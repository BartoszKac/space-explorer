package com.nasa.dashboard.feature.nasa.spaceweather;

import com.nasa.dashboard.feature.nasa.spaceweather.DonkiPayloads.CmePayload;
import com.nasa.dashboard.feature.nasa.spaceweather.DonkiPayloads.StormPayload;
import com.nasa.dashboard.feature.nasa.NasaClient;
import com.nasa.dashboard.shared.time.DateRange;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;

@Service
class SpaceWeatherService {

    private static final String CME_PATH = "/DONKI/CME";
    private static final String STORM_PATH = "/DONKI/GST";
    private static final int DEFAULT_DAYS = 30;
    private static final int MAX_DAYS = 60;

    private final NasaClient nasaClient;
    private final SpaceWeatherMapper mapper;

    SpaceWeatherService(NasaClient nasaClient, SpaceWeatherMapper mapper) {
        this.nasaClient = nasaClient;
        this.mapper = mapper;
    }

    SpaceWeatherReport fetch(Optional<LocalDate> startDate, Optional<LocalDate> endDate) {
        LocalDate end = endDate.orElseGet(LocalDate::now);
        DateRange range = new DateRange(startDate.orElse(end.minusDays(DEFAULT_DAYS - 1)), end).requireMaxLength(MAX_DAYS);
        Map<String, String> params = Map.of(
                "startDate", range.start().toString(),
                "endDate", range.end().toString());

        List<CmePayload> cmePayloads = nasaClient.get(CME_PATH, params, new ParameterizedTypeReference<>() {
        });
        List<StormPayload> stormPayloads = nasaClient.get(STORM_PATH, params, new ParameterizedTypeReference<>() {
        });

        List<CoronalMassEjection> cmes = orEmpty(cmePayloads).stream()
                .map(mapper::toCme)
                .sorted(Comparator.comparing(CoronalMassEjection::startTime).reversed())
                .toList();
        List<GeomagneticStorm> storms = orEmpty(stormPayloads).stream()
                .map(mapper::toStorm)
                .sorted(Comparator.comparing(GeomagneticStorm::startTime).reversed())
                .toList();

        return new SpaceWeatherReport(
                range.start(),
                range.end(),
                fastestCme(cmes),
                storms.stream().mapToDouble(GeomagneticStorm::maxKpIndex).max().orElse(0),
                cmes,
                storms);
    }

    private <T> List<T> orEmpty(List<T> list) {
        return Objects.requireNonNullElse(list, List.of());
    }

    private Double fastestCme(List<CoronalMassEjection> cmes) {
        return cmes.stream()
                .map(CoronalMassEjection::speedKmPerSecond)
                .filter(Objects::nonNull)
                .max(Double::compare)
                .orElse(null);
    }
}
