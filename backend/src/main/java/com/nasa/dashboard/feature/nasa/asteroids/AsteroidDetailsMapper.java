package com.nasa.dashboard.feature.nasa.asteroids;

import com.nasa.dashboard.feature.nasa.asteroids.AsteroidDetails.Approach;
import com.nasa.dashboard.feature.nasa.asteroids.AsteroidDetails.Orbit;
import com.nasa.dashboard.feature.nasa.asteroids.NeoDetailsPayload.OrbitalData;
import com.nasa.dashboard.feature.nasa.asteroids.NeoFeedPayload.CloseApproach;
import java.time.LocalDate;
import java.util.Comparator;
import java.util.List;
import org.springframework.stereotype.Component;

@Component
class AsteroidDetailsMapper {

    private static final int RECENT_LIMIT = 5;
    private static final int UPCOMING_LIMIT = 10;

    AsteroidDetails toDetails(NeoDetailsPayload neo, LocalDate today) {
        List<Approach> approaches = neo.closeApproaches().stream()
                .map(this::toApproach)
                .sorted(Comparator.comparing(Approach::date))
                .toList();
        return new AsteroidDetails(
                neo.id(),
                neo.name(),
                neo.designation(),
                neo.jplUrl(),
                neo.absoluteMagnitude(),
                neo.estimatedDiameter().meters().min(),
                neo.estimatedDiameter().meters().max(),
                neo.hazardous(),
                neo.sentryObject(),
                toOrbit(neo.orbitalData()),
                recent(approaches, today),
                upcoming(approaches, today));
    }

    private List<Approach> recent(List<Approach> approaches, LocalDate today) {
        return approaches.stream()
                .filter(approach -> approach.date().isBefore(today))
                .sorted(Comparator.comparing(Approach::date).reversed())
                .limit(RECENT_LIMIT)
                .toList();
    }

    private List<Approach> upcoming(List<Approach> approaches, LocalDate today) {
        return approaches.stream()
                .filter(approach -> !approach.date().isBefore(today))
                .limit(UPCOMING_LIMIT)
                .toList();
    }

    private Approach toApproach(CloseApproach approach) {
        return new Approach(
                approach.date(),
                approach.orbitingBody(),
                approach.velocity().kilometersPerHour(),
                approach.missDistance().kilometers(),
                approach.missDistance().lunar());
    }

    private Orbit toOrbit(OrbitalData orbit) {
        return new Orbit(
                orbit.orbitClass().type(),
                orbit.orbitClass().description(),
                orbit.orbitalPeriod(),
                orbit.eccentricity(),
                orbit.inclination(),
                orbit.semiMajorAxis(),
                orbit.perihelionDistance(),
                orbit.aphelionDistance(),
                orbit.minimumOrbitIntersection(),
                orbit.firstObservation(),
                orbit.lastObservation(),
                orbit.observationsUsed());
    }
}
