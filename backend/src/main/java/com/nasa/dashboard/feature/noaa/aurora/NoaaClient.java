package com.nasa.dashboard.feature.noaa.aurora;

import com.nasa.dashboard.feature.noaa.NoaaProperties;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.KpEntry;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.OvationPayload;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.ScalesDay;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.SolarWindMagneticField;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.SolarWindSpeed;
import com.nasa.dashboard.shared.http.UpstreamClientFactory;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.Optional;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
class NoaaClient {

    private static final String SOURCE = "NOAA SWPC";
    private static final String CURRENT_DAY_KEY = "0";

    private final RestClient restClient;

    NoaaClient(UpstreamClientFactory clientFactory, NoaaProperties properties) {
        this.restClient = clientFactory.create(SOURCE, properties.apiUrl());
    }

    List<KpEntry> kpTimeline() {
        return orEmpty(get("/products/noaa-planetary-k-index-forecast.json", new ParameterizedTypeReference<List<KpEntry>>() {
        }));
    }

    OvationPayload auroraForecast() {
        return get("/json/ovation_aurora_latest.json", new ParameterizedTypeReference<OvationPayload>() {
        });
    }

    Optional<SolarWindSpeed> solarWindSpeed() {
        return orEmpty(get("/products/summary/solar-wind-speed.json", new ParameterizedTypeReference<List<SolarWindSpeed>>() {
        })).stream().findFirst();
    }

    Optional<SolarWindMagneticField> solarWindMagneticField() {
        return orEmpty(get("/products/summary/solar-wind-mag-field.json", new ParameterizedTypeReference<List<SolarWindMagneticField>>() {
        })).stream().findFirst();
    }

    Optional<ScalesDay> currentScales() {
        Map<String, ScalesDay> scales = get("/products/noaa-scales.json", new ParameterizedTypeReference<Map<String, ScalesDay>>() {
        });
        return Optional.ofNullable(scales).map(days -> days.get(CURRENT_DAY_KEY));
    }

    private <T> T get(String path, ParameterizedTypeReference<T> type) {
        return restClient.get().uri(path).retrieve().body(type);
    }

    private <T> List<T> orEmpty(List<T> list) {
        return Objects.requireNonNullElse(list, List.of());
    }
}
