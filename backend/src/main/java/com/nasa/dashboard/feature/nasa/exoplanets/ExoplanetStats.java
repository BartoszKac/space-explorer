package com.nasa.dashboard.feature.nasa.exoplanets;

import java.util.List;

public record ExoplanetStats(
        int totalPlanets,
        long potentiallyHabitable,
        Exoplanet nearest,
        Integer latestDiscoveryYear,
        List<CategoryCount> discoveryMethods,
        List<YearCount> discoveriesByYear) {

    public record CategoryCount(String name, long count) {
    }

    public record YearCount(int year, long count) {
    }
}
