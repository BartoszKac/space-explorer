package com.nasa.dashboard.feature.nasa.spaceweather;

import java.time.OffsetDateTime;

public record GeomagneticStorm(
        String id,
        OffsetDateTime startTime,
        double maxKpIndex,
        StormScale scale,
        int readings,
        String link) {
}
