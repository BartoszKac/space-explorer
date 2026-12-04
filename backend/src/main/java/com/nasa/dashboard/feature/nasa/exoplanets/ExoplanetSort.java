package com.nasa.dashboard.feature.nasa.exoplanets;

import java.util.Comparator;
import java.util.function.Function;

public enum ExoplanetSort {
    NEWEST(Exoplanet::discoveryYear, true),
    NEAREST(Exoplanet::distanceLightYears, false),
    LARGEST(Exoplanet::radiusEarth, true),
    SMALLEST(Exoplanet::radiusEarth, false),
    HEAVIEST(Exoplanet::massEarth, true);

    private final Comparator<Exoplanet> comparator;

    <T extends Comparable<T>> ExoplanetSort(Function<Exoplanet, T> key, boolean descending) {
        Comparator<T> order = descending ? Comparator.reverseOrder() : Comparator.naturalOrder();
        this.comparator = Comparator.comparing(key, Comparator.nullsLast(order))
                .thenComparing(Exoplanet::name);
    }

    Comparator<Exoplanet> comparator() {
        return comparator;
    }
}
