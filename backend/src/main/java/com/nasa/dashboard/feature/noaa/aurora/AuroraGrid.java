package com.nasa.dashboard.feature.noaa.aurora;

import java.util.List;
import java.util.stream.IntStream;

final class AuroraGrid {

    private static final int LONGITUDES = 360;
    private static final int LATITUDE_OFFSET = 90;
    private static final int LATITUDES = 181;

    private final int[][] probabilities = new int[LONGITUDES][LATITUDES];

    AuroraGrid(List<List<Integer>> coordinates) {
        coordinates.stream()
                .filter(point -> point.size() == 3)
                .forEach(point -> probabilities[Math.floorMod(point.get(0), LONGITUDES)][point.get(1) + LATITUDE_OFFSET] = point.get(2));
    }

    int at(double latitude, double longitude) {
        return probabilities[Math.floorMod((int) Math.round(longitude), LONGITUDES)][(int) Math.round(latitude) + LATITUDE_OFFSET];
    }

    IntStream region(int minLatitude, int maxLatitude, int minLongitude, int maxLongitude) {
        return IntStream.rangeClosed(minLongitude, maxLongitude)
                .flatMap(longitude -> IntStream.rangeClosed(minLatitude, maxLatitude)
                        .map(latitude -> at(latitude, longitude)));
    }
}
