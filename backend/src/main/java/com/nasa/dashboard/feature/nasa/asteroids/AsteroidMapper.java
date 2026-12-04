package com.nasa.dashboard.feature.nasa.asteroids;

import com.nasa.dashboard.feature.nasa.asteroids.NeoFeedPayload.CloseApproach;
import com.nasa.dashboard.feature.nasa.asteroids.NeoFeedPayload.NeoPayload;
import java.util.Collection;
import java.util.Comparator;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class AsteroidMapper {

    List<Asteroid> toAsteroids(NeoFeedPayload payload) {
        return payload.nearEarthObjects().values().stream()
                .flatMap(Collection::stream)
                .map(this::toAsteroid)
                .flatMap(Optional::stream)
                .sorted(Comparator.comparing(Asteroid::approachDate).thenComparingDouble(Asteroid::missDistanceKm))
                .toList();
    }

    private Optional<Asteroid> toAsteroid(NeoPayload neo) {
        return neo.closeApproaches().stream()
                .findFirst()
                .map(approach -> toAsteroid(neo, approach));
    }

    private Asteroid toAsteroid(NeoPayload neo, CloseApproach approach) {
        return new Asteroid(
                neo.id(),
                neo.name(),
                neo.jplUrl(),
                neo.absoluteMagnitude(),
                neo.estimatedDiameter().meters().min(),
                neo.estimatedDiameter().meters().max(),
                neo.hazardous(),
                approach.date(),
                approach.velocity().kilometersPerHour(),
                approach.missDistance().kilometers(),
                approach.missDistance().lunar());
    }
}
