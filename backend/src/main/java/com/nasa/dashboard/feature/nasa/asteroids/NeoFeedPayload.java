package com.nasa.dashboard.feature.nasa.asteroids;

import com.fasterxml.jackson.annotation.JsonAlias;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;

record NeoFeedPayload(@JsonAlias("near_earth_objects") Map<LocalDate, List<NeoPayload>> nearEarthObjects) {

    record NeoPayload(
            String id,
            String name,
            @JsonAlias("nasa_jpl_url") String jplUrl,
            @JsonAlias("absolute_magnitude_h") double absoluteMagnitude,
            @JsonAlias("estimated_diameter") EstimatedDiameter estimatedDiameter,
            @JsonAlias("is_potentially_hazardous_asteroid") boolean hazardous,
            @JsonAlias("close_approach_data") List<CloseApproach> closeApproaches) {
    }

    record EstimatedDiameter(DiameterRange meters) {
    }

    record DiameterRange(
            @JsonAlias("estimated_diameter_min") double min,
            @JsonAlias("estimated_diameter_max") double max) {
    }

    record CloseApproach(
            @JsonAlias("close_approach_date") LocalDate date,
            @JsonAlias("orbiting_body") String orbitingBody,
            @JsonAlias("relative_velocity") Velocity velocity,
            @JsonAlias("miss_distance") MissDistance missDistance) {
    }

    record Velocity(@JsonAlias("kilometers_per_hour") double kilometersPerHour) {
    }

    record MissDistance(double kilometers, double lunar, double astronomical) {
    }
}
