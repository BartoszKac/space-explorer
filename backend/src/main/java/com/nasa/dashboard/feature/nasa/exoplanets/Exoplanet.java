package com.nasa.dashboard.feature.nasa.exoplanets;

public record Exoplanet(
        String name,
        String hostStar,
        Integer discoveryYear,
        String discoveryMethod,
        String discoveryFacility,
        Double orbitalPeriodDays,
        Double radiusEarth,
        Double massEarth,
        Double equilibriumTemperatureKelvin,
        Double distanceLightYears,
        Integer starsInSystem,
        Integer planetsInSystem,
        boolean potentiallyHabitable) {
}
