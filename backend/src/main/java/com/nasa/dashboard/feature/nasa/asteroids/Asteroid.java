package com.nasa.dashboard.feature.nasa.asteroids;

import java.time.LocalDate;

public record Asteroid(
        String id,
        String name,
        String jplUrl,
        double absoluteMagnitude,
        double minDiameterMeters,
        double maxDiameterMeters,
        boolean hazardous,
        LocalDate approachDate,
        double velocityKmPerHour,
        double missDistanceKm,
        double missDistanceLunar) {
}
