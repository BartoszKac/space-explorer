package com.nasa.dashboard.feature.nasa.spaceweather;

import com.nasa.dashboard.feature.nasa.spaceweather.DonkiPayloads.CmeAnalysis;
import com.nasa.dashboard.feature.nasa.spaceweather.DonkiPayloads.CmePayload;
import com.nasa.dashboard.feature.nasa.spaceweather.DonkiPayloads.Instrument;
import com.nasa.dashboard.feature.nasa.spaceweather.DonkiPayloads.KpReading;
import com.nasa.dashboard.feature.nasa.spaceweather.DonkiPayloads.StormPayload;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class SpaceWeatherMapper {

    CoronalMassEjection toCme(CmePayload payload) {
        Optional<CmeAnalysis> analysis = mostAccurate(payload.cmeAnalyses());
        return new CoronalMassEjection(
                payload.activityId(),
                payload.startTime(),
                analysis.map(CmeAnalysis::speed).orElse(null),
                analysis.map(CmeAnalysis::halfAngle).orElse(null),
                analysis.map(CmeAnalysis::latitude).orElse(null),
                analysis.map(CmeAnalysis::longitude).orElse(null),
                analysis.map(CmeAnalysis::type).orElse(null),
                blankToNull(payload.sourceLocation()),
                payload.note(),
                instrumentNames(payload.instruments()),
                payload.link());
    }

    GeomagneticStorm toStorm(StormPayload payload) {
        List<KpReading> readings = Objects.requireNonNullElse(payload.allKpIndex(), List.of());
        double maxKp = readings.stream().mapToDouble(KpReading::kpIndex).max().orElse(0);
        return new GeomagneticStorm(
                payload.id(),
                payload.startTime(),
                maxKp,
                StormScale.fromKpIndex(maxKp),
                readings.size(),
                payload.link());
    }

    private Optional<CmeAnalysis> mostAccurate(List<CmeAnalysis> analyses) {
        List<CmeAnalysis> safe = Objects.requireNonNullElse(analyses, List.of());
        return safe.stream()
                .filter(CmeAnalysis::isMostAccurate)
                .findFirst()
                .or(() -> safe.stream().findFirst());
    }

    private List<String> instrumentNames(List<Instrument> instruments) {
        return Objects.requireNonNullElse(instruments, List.<Instrument>of()).stream()
                .map(Instrument::displayName)
                .toList();
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value;
    }
}
