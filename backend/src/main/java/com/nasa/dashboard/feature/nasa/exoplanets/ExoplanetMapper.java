package com.nasa.dashboard.feature.nasa.exoplanets;

import org.springframework.stereotype.Component;

@Component
class ExoplanetMapper {

    private static final double LIGHT_YEARS_PER_PARSEC = 3.26156;
    private static final double MIN_HABITABLE_RADIUS = 0.5;
    private static final double MAX_HABITABLE_RADIUS = 1.6;
    private static final double MIN_HABITABLE_TEMPERATURE = 180;
    private static final double MAX_HABITABLE_TEMPERATURE = 310;

    Exoplanet toExoplanet(ExoplanetPayload payload) {
        return new Exoplanet(
                payload.name(),
                payload.hostStar(),
                payload.discoveryYear(),
                payload.discoveryMethod(),
                payload.discoveryFacility(),
                payload.orbitalPeriodDays(),
                payload.radiusEarth(),
                payload.massEarth(),
                payload.equilibriumTemperatureKelvin(),
                payload.distanceParsecs() == null ? null : payload.distanceParsecs() * LIGHT_YEARS_PER_PARSEC,
                payload.starsInSystem(),
                payload.planetsInSystem(),
                isPotentiallyHabitable(payload));
    }

    private boolean isPotentiallyHabitable(ExoplanetPayload payload) {
        return within(payload.radiusEarth(), MIN_HABITABLE_RADIUS, MAX_HABITABLE_RADIUS)
                && within(payload.equilibriumTemperatureKelvin(), MIN_HABITABLE_TEMPERATURE, MAX_HABITABLE_TEMPERATURE);
    }

    private boolean within(Double value, double min, double max) {
        return value != null && value >= min && value <= max;
    }
}
