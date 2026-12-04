package com.nasa.dashboard.feature.noaa.aurora;

import java.time.Instant;
import java.time.OffsetDateTime;
import java.util.List;

public record AuroraReport(
        OffsetDateTime observationTime,
        OffsetDateTime forecastTime,
        RegionChance poland,
        List<CityChance> cities,
        Double currentKp,
        Double maxPredictedKpNext24h,
        List<KpPoint> kpTimeline,
        SolarWind solarWind,
        NoaaScales scales) {

    public enum Verdict {
        HIGH,
        POSSIBLE,
        LOW
    }

    public enum KpKind {
        OBSERVED,
        ESTIMATED,
        PREDICTED
    }

    public record RegionChance(int maxProbability, double averageProbability, Verdict verdict) {
    }

    public record CityChance(String name, double latitude, double longitude, int probability) {
    }

    public record KpPoint(Instant time, double kp, KpKind kind, String scale) {
    }

    public record SolarWind(Double speedKmPerSecond, Double btNanotesla, Double bzNanotesla) {
    }

    public record NoaaScales(String geomagnetic, String solarRadiation, String radioBlackout) {
    }
}
