package com.nasa.dashboard.feature.nasa.asteroids;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.nasa.dashboard.feature.nasa.asteroids.NeoFeedPayload.CloseApproach;
import com.nasa.dashboard.feature.nasa.asteroids.NeoFeedPayload.EstimatedDiameter;
import java.time.LocalDate;
import java.util.List;

record NeoDetailsPayload(
        String id,
        String name,
        String designation,
        @JsonAlias("nasa_jpl_url") String jplUrl,
        @JsonAlias("absolute_magnitude_h") double absoluteMagnitude,
        @JsonAlias("estimated_diameter") EstimatedDiameter estimatedDiameter,
        @JsonAlias("is_potentially_hazardous_asteroid") boolean hazardous,
        @JsonAlias("is_sentry_object") boolean sentryObject,
        @JsonAlias("close_approach_data") List<CloseApproach> closeApproaches,
        @JsonAlias("orbital_data") OrbitalData orbitalData) {

    record OrbitalData(
            @JsonAlias("first_observation_date") LocalDate firstObservation,
            @JsonAlias("last_observation_date") LocalDate lastObservation,
            @JsonAlias("observations_used") int observationsUsed,
            @JsonAlias("orbital_period") double orbitalPeriod,
            double eccentricity,
            double inclination,
            @JsonAlias("semi_major_axis") double semiMajorAxis,
            @JsonAlias("perihelion_distance") double perihelionDistance,
            @JsonAlias("aphelion_distance") double aphelionDistance,
            @JsonAlias("minimum_orbit_intersection") double minimumOrbitIntersection,
            @JsonAlias("orbit_class") OrbitClass orbitClass) {
    }

    record OrbitClass(
            @JsonAlias("orbit_class_type") String type,
            @JsonAlias("orbit_class_description") String description) {
    }
}
