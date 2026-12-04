package com.nasa.dashboard.feature.iss.live;

import java.time.Instant;

public record IssPosition(
        double latitude,
        double longitude,
        Double altitudeKm,
        Double velocityKmPerHour,
        Boolean inSunlight,
        Double footprintKm,
        Instant timestamp,
        String source) {

    private static final String DAYLIGHT = "daylight";
    private static final String PRIMARY_SOURCE = "Where the ISS at";
    private static final String FALLBACK_SOURCE = "Open Notify";

    static IssPosition from(IssPayload payload) {
        return new IssPosition(
                payload.latitude(),
                payload.longitude(),
                payload.altitude(),
                payload.velocity(),
                DAYLIGHT.equals(payload.visibility()),
                payload.footprint(),
                Instant.ofEpochSecond(payload.timestamp()),
                PRIMARY_SOURCE);
    }

    static IssPosition approximate(double latitude, double longitude, Instant timestamp) {
        return new IssPosition(latitude, longitude, null, null, null, null, timestamp, FALLBACK_SOURCE);
    }
}
