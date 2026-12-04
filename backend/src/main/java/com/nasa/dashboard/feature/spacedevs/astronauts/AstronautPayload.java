package com.nasa.dashboard.feature.spacedevs.astronauts;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Country;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Image;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Named;
import java.time.Duration;
import java.time.OffsetDateTime;
import java.util.List;

record AstronautPayload(
        int id,
        String name,
        Named type,
        Named agency,
        Image image,
        @JsonAlias("time_in_space") Duration timeInSpace,
        @JsonAlias("eva_time") Duration evaTime,
        Integer age,
        List<Country> nationality,
        String bio,
        String wiki,
        @JsonAlias("first_flight") OffsetDateTime firstFlight,
        @JsonAlias("last_flight") OffsetDateTime lastFlight) {

    private static final String NON_HUMAN = "Non-Human";

    boolean isHuman() {
        return type == null || !NON_HUMAN.equals(type.name());
    }
}
