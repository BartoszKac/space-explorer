package com.nasa.dashboard.feature.spacedevs.astronauts;

import java.time.OffsetDateTime;

public record Astronaut(
        int id,
        String name,
        String agency,
        String agencyAbbrev,
        String nationality,
        String countryCode,
        Integer age,
        String imageUrl,
        long daysInSpace,
        double evaHours,
        String bio,
        String wikiUrl,
        OffsetDateTime firstFlight,
        OffsetDateTime currentMissionLaunch) {
}
