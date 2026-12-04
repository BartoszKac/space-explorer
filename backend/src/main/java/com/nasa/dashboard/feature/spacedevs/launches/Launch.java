package com.nasa.dashboard.feature.spacedevs.launches;

import java.time.OffsetDateTime;

public record Launch(
        String id,
        String name,
        String status,
        String statusCode,
        OffsetDateTime net,
        OffsetDateTime windowStart,
        OffsetDateTime windowEnd,
        Integer probability,
        String weatherConcerns,
        String provider,
        String providerType,
        String rocket,
        String missionName,
        String missionDescription,
        String missionType,
        String orbit,
        String padName,
        String location,
        String countryCode,
        String mapUrl,
        String imageUrl,
        boolean webcastLive) {
}
