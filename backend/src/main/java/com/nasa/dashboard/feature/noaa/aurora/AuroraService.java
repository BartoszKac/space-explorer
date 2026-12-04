package com.nasa.dashboard.feature.noaa.aurora;

import com.nasa.dashboard.feature.noaa.NoaaProperties;
import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.KpKind;
import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.KpPoint;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.OvationPayload;
import com.nasa.dashboard.shared.cache.TimedCache;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
class AuroraService {

    private static final Duration FORECAST_HORIZON = Duration.ofHours(24);
    private static final Duration KP_INTERVAL = Duration.ofHours(3);

    private final NoaaClient client;
    private final AuroraMapper mapper;
    private final TimedCache<AuroraReport> cache;
    private final Clock clock = Clock.systemUTC();

    AuroraService(NoaaClient client, AuroraMapper mapper, NoaaProperties properties) {
        this.client = client;
        this.mapper = mapper;
        this.cache = new TimedCache<>(properties.auroraCacheTtl());
    }

    AuroraReport report() {
        return cache.get(this::buildReport);
    }

    private AuroraReport buildReport() {
        OvationPayload ovation = client.auroraForecast();
        AuroraGrid grid = new AuroraGrid(ovation.coordinates());
        List<KpPoint> timeline = client.kpTimeline().stream().map(mapper::toKpPoint).toList();
        return new AuroraReport(
                ovation.observationTime(),
                ovation.forecastTime(),
                mapper.polandChance(grid),
                mapper.cityChances(grid),
                currentKp(timeline),
                maxKpInNextDay(timeline),
                timeline,
                mapper.toSolarWind(client.solarWindSpeed(), client.solarWindMagneticField()),
                mapper.toScales(client.currentScales()));
    }

    private Double currentKp(List<KpPoint> timeline) {
        return timeline.stream()
                .filter(point -> point.kind() != KpKind.PREDICTED)
                .reduce((first, second) -> second)
                .map(KpPoint::kp)
                .orElse(null);
    }

    private Double maxKpInNextDay(List<KpPoint> timeline) {
        Instant now = clock.instant();
        Instant from = now.minus(KP_INTERVAL);
        Instant to = now.plus(FORECAST_HORIZON);
        return timeline.stream()
                .filter(point -> point.time().isAfter(from) && point.time().isBefore(to))
                .map(KpPoint::kp)
                .max(Double::compare)
                .orElse(null);
    }
}
