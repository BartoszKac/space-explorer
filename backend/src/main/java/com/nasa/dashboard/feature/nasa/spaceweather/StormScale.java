package com.nasa.dashboard.feature.nasa.spaceweather;

import java.util.Arrays;
import java.util.Comparator;

public enum StormScale {
    G0(0),
    G1(5),
    G2(6),
    G3(7),
    G4(8),
    G5(9);

    private final double minKpIndex;

    StormScale(double minKpIndex) {
        this.minKpIndex = minKpIndex;
    }

    static StormScale fromKpIndex(double kpIndex) {
        return Arrays.stream(values())
                .filter(scale -> kpIndex >= scale.minKpIndex)
                .max(Comparator.comparingDouble(scale -> scale.minKpIndex))
                .orElse(G0);
    }
}
