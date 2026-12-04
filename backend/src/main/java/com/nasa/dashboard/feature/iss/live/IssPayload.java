package com.nasa.dashboard.feature.iss.live;

record IssPayload(
        double latitude,
        double longitude,
        double altitude,
        double velocity,
        String visibility,
        double footprint,
        long timestamp) {
}
