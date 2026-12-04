package com.nasa.dashboard.feature.spacedevs.launches;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Country;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Image;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Named;
import java.time.OffsetDateTime;

record LaunchPayload(
        String id,
        String name,
        Named status,
        OffsetDateTime net,
        @JsonAlias("window_start") OffsetDateTime windowStart,
        @JsonAlias("window_end") OffsetDateTime windowEnd,
        Integer probability,
        @JsonAlias("weather_concerns") String weatherConcerns,
        @JsonAlias("launch_service_provider") Provider provider,
        Rocket rocket,
        Mission mission,
        Pad pad,
        Image image,
        @JsonAlias("webcast_live") boolean webcastLive) {

    record Provider(String name, Named type) {
    }

    record Rocket(Configuration configuration) {
    }

    record Configuration(@JsonAlias("full_name") String fullName) {
    }

    record Mission(String name, String description, String type, Named orbit) {
    }

    record Pad(String name, Named location, Country country, Double latitude, Double longitude, @JsonAlias("map_url") String mapUrl) {
    }
}
