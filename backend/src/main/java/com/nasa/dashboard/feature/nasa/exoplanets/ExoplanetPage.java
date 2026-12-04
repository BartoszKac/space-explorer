package com.nasa.dashboard.feature.nasa.exoplanets;

import java.util.List;

public record ExoplanetPage(
        ExoplanetStats stats,
        int page,
        int pageSize,
        int totalMatching,
        List<Exoplanet> planets) {
}
