package com.nasa.dashboard.feature.nasa.epic;

import java.time.LocalDateTime;

public record EarthImage(
        String identifier,
        String caption,
        LocalDateTime takenAt,
        String imageUrl,
        Coordinates centroid) {
}
