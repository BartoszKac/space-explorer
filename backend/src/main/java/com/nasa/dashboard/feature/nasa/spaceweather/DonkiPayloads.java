package com.nasa.dashboard.feature.nasa.spaceweather;

import com.fasterxml.jackson.annotation.JsonAlias;
import java.time.OffsetDateTime;
import java.util.List;

final class DonkiPayloads {

    private DonkiPayloads() {
    }

    record CmePayload(
            @JsonAlias("activityID") String activityId,
            OffsetDateTime startTime,
            String note,
            String sourceLocation,
            String link,
            List<Instrument> instruments,
            List<CmeAnalysis> cmeAnalyses) {
    }

    record Instrument(String displayName) {
    }

    record CmeAnalysis(
            boolean isMostAccurate,
            Double speed,
            Double halfAngle,
            Double latitude,
            Double longitude,
            String type) {
    }

    record StormPayload(
            @JsonAlias("gstID") String id,
            OffsetDateTime startTime,
            String link,
            List<KpReading> allKpIndex) {
    }

    record KpReading(double kpIndex, OffsetDateTime observedTime) {
    }
}
