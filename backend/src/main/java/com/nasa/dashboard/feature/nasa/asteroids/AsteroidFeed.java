package com.nasa.dashboard.feature.nasa.asteroids;

import com.nasa.dashboard.shared.time.DateRange;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;

public record AsteroidFeed(
        LocalDate startDate,
        LocalDate endDate,
        int total,
        long hazardousCount,
        Asteroid closest,
        Asteroid fastest,
        Asteroid largest,
        List<Asteroid> asteroids) {

    static AsteroidFeed of(DateRange range, List<Asteroid> asteroids) {
        return new AsteroidFeed(
                range.start(),
                range.end(),
                asteroids.size(),
                asteroids.stream().filter(Asteroid::hazardous).count(),
                asteroids.stream().min(Comparator.comparingDouble(Asteroid::missDistanceKm)).orElse(null),
                asteroids.stream().max(Comparator.comparingDouble(Asteroid::velocityKmPerHour)).orElse(null),
                asteroids.stream().max(Comparator.comparingDouble(Asteroid::maxDiameterMeters)).orElse(null),
                asteroids);
    }
}
