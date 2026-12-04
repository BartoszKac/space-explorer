package com.nasa.dashboard.feature.nasa.spaceweather;

import java.time.LocalDate;
import java.util.List;

public record SpaceWeatherReport(
        LocalDate startDate,
        LocalDate endDate,
        Double fastestCmeKmPerSecond,
        double strongestKpIndex,
        List<CoronalMassEjection> coronalMassEjections,
        List<GeomagneticStorm> geomagneticStorms) {
}
