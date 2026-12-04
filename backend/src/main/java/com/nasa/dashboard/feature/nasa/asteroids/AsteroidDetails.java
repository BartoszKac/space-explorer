package com.nasa.dashboard.feature.nasa.asteroids;

import java.time.LocalDate;
import java.util.List;

public record AsteroidDetails(
        String id,
        String name,
        String designation,
        String jplUrl,
        double absoluteMagnitude,
        double minDiameterMeters,
        double maxDiameterMeters,
        boolean hazardous,
        boolean sentryObject,
        Orbit orbit,
        List<Approach> recentApproaches,
        List<Approach> upcomingApproaches) {

    public record Orbit(
            String classType,
            String classDescription,
            double periodDays,
            double eccentricity,
            double inclinationDegrees,
            double semiMajorAxisAu,
            double perihelionAu,
            double aphelionAu,
            double minimumOrbitIntersectionAu,
            LocalDate firstObservation,
            LocalDate lastObservation,
            int observationsUsed) {
    }

    public record Approach(
            LocalDate date,
            String orbitingBody,
            double velocityKmPerHour,
            double missDistanceKm,
            double missDistanceLunar) {
    }
}
