package com.nasa.dashboard.feature.nasa.exoplanets;

import com.fasterxml.jackson.annotation.JsonAlias;

record ExoplanetPayload(
        @JsonAlias("pl_name") String name,
        @JsonAlias("hostname") String hostStar,
        @JsonAlias("disc_year") Integer discoveryYear,
        @JsonAlias("discoverymethod") String discoveryMethod,
        @JsonAlias("disc_facility") String discoveryFacility,
        @JsonAlias("pl_orbper") Double orbitalPeriodDays,
        @JsonAlias("pl_rade") Double radiusEarth,
        @JsonAlias("pl_bmasse") Double massEarth,
        @JsonAlias("pl_eqt") Double equilibriumTemperatureKelvin,
        @JsonAlias("sy_dist") Double distanceParsecs,
        @JsonAlias("sy_snum") Integer starsInSystem,
        @JsonAlias("sy_pnum") Integer planetsInSystem) {

    static final String COLUMNS = "pl_name,hostname,disc_year,discoverymethod,disc_facility,"
            + "pl_orbper,pl_rade,pl_bmasse,pl_eqt,sy_dist,sy_snum,sy_pnum";
}
