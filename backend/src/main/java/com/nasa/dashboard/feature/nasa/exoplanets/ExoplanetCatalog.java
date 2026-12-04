package com.nasa.dashboard.feature.nasa.exoplanets;

import com.nasa.dashboard.feature.nasa.exoplanets.ExoplanetStats.CategoryCount;
import com.nasa.dashboard.feature.nasa.exoplanets.ExoplanetStats.YearCount;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import java.util.Objects;
import java.util.function.Function;
import java.util.stream.Collectors;

record ExoplanetCatalog(List<Exoplanet> planets, ExoplanetStats stats) {

    static ExoplanetCatalog of(List<Exoplanet> planets) {
        return new ExoplanetCatalog(planets, statsOf(planets));
    }

    private static ExoplanetStats statsOf(List<Exoplanet> planets) {
        return new ExoplanetStats(
                planets.size(),
                planets.stream().filter(Exoplanet::potentiallyHabitable).count(),
                planets.stream()
                        .filter(planet -> planet.distanceLightYears() != null)
                        .min(Comparator.comparingDouble(Exoplanet::distanceLightYears))
                        .orElse(null),
                planets.stream().map(Exoplanet::discoveryYear).filter(Objects::nonNull).max(Integer::compare).orElse(null),
                methodCounts(planets),
                yearCounts(planets));
    }

    private static List<CategoryCount> methodCounts(List<Exoplanet> planets) {
        return countBy(planets, Exoplanet::discoveryMethod).entrySet().stream()
                .map(entry -> new CategoryCount(entry.getKey(), entry.getValue()))
                .sorted(Comparator.comparingLong(CategoryCount::count).reversed())
                .toList();
    }

    private static List<YearCount> yearCounts(List<Exoplanet> planets) {
        return countBy(planets, Exoplanet::discoveryYear).entrySet().stream()
                .map(entry -> new YearCount(entry.getKey(), entry.getValue()))
                .sorted(Comparator.comparingInt(YearCount::year))
                .toList();
    }

    private static <K> Map<K, Long> countBy(List<Exoplanet> planets, Function<Exoplanet, K> key) {
        return planets.stream()
                .filter(planet -> key.apply(planet) != null)
                .collect(Collectors.groupingBy(key, Collectors.counting()));
    }
}
