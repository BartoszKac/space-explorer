package com.nasa.dashboard.feature.nasa.spaceweather;

import java.time.OffsetDateTime;
import java.util.List;

public record CoronalMassEjection(
        String id,
        OffsetDateTime startTime,
        Double speedKmPerSecond,
        Double halfAngleDegrees,
        Double latitude,
        Double longitude,
        String type,
        String sourceLocation,
        String note,
        List<String> instruments,
        String link) {
}
