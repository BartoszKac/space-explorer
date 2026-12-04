package com.nasa.dashboard.feature.noaa.aurora;

import com.fasterxml.jackson.annotation.JsonAlias;
import java.time.LocalDateTime;
import java.time.OffsetDateTime;
import java.util.List;

final class NoaaPayloads {

    private NoaaPayloads() {
    }

    record KpEntry(
            @JsonAlias("time_tag") LocalDateTime time,
            double kp,
            String observed,
            @JsonAlias("noaa_scale") String noaaScale) {
    }

    record OvationPayload(
            @JsonAlias("Observation Time") OffsetDateTime observationTime,
            @JsonAlias("Forecast Time") OffsetDateTime forecastTime,
            List<List<Integer>> coordinates) {
    }

    record SolarWindSpeed(@JsonAlias("proton_speed") Double protonSpeed) {
    }

    record SolarWindMagneticField(Double bt, @JsonAlias("bz_gsm") Double bz) {
    }

    record ScalesDay(
            @JsonAlias("G") Scale geomagnetic,
            @JsonAlias("S") Scale solarRadiation,
            @JsonAlias("R") Scale radioBlackout) {
    }

    record Scale(@JsonAlias("Scale") String level, @JsonAlias("Text") String text) {
    }
}
