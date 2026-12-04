package com.nasa.dashboard.feature.noaa.aurora;

import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.CityChance;
import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.KpKind;
import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.KpPoint;
import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.NoaaScales;
import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.RegionChance;
import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.SolarWind;
import com.nasa.dashboard.feature.noaa.aurora.AuroraReport.Verdict;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.KpEntry;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.ScalesDay;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.SolarWindMagneticField;
import com.nasa.dashboard.feature.noaa.aurora.NoaaPayloads.SolarWindSpeed;
import java.time.ZoneOffset;
import java.util.List;
import java.util.Locale;
import java.util.Optional;
import java.util.stream.IntStream;
import org.springframework.stereotype.Component;

@Component
class AuroraMapper {

    private static final int POLAND_MIN_LATITUDE = 49;
    private static final int POLAND_MAX_LATITUDE = 55;
    private static final int POLAND_MIN_LONGITUDE = 14;
    private static final int POLAND_MAX_LONGITUDE = 24;
    private static final int HIGH_THRESHOLD = 50;
    private static final int POSSIBLE_THRESHOLD = 10;

    private static final List<City> CITIES = List.of(
            new City("Gdańsk", 54.35, 18.65),
            new City("Szczecin", 53.43, 14.55),
            new City("Olsztyn", 53.78, 20.49),
            new City("Poznań", 52.41, 16.93),
            new City("Warszawa", 52.23, 21.01),
            new City("Wrocław", 51.11, 17.04),
            new City("Lublin", 51.25, 22.57),
            new City("Kraków", 50.06, 19.94));

    RegionChance polandChance(AuroraGrid grid) {
        int[] values = grid.region(POLAND_MIN_LATITUDE, POLAND_MAX_LATITUDE, POLAND_MIN_LONGITUDE, POLAND_MAX_LONGITUDE).toArray();
        int max = IntStream.of(values).max().orElse(0);
        double average = IntStream.of(values).average().orElse(0);
        return new RegionChance(max, average, verdict(max));
    }

    List<CityChance> cityChances(AuroraGrid grid) {
        return CITIES.stream()
                .map(city -> new CityChance(city.name(), city.latitude(), city.longitude(), grid.at(city.latitude(), city.longitude())))
                .toList();
    }

    KpPoint toKpPoint(KpEntry entry) {
        return new KpPoint(entry.time().toInstant(ZoneOffset.UTC), entry.kp(), kind(entry.observed()), entry.noaaScale());
    }

    SolarWind toSolarWind(Optional<SolarWindSpeed> speed, Optional<SolarWindMagneticField> field) {
        return new SolarWind(
                speed.map(SolarWindSpeed::protonSpeed).orElse(null),
                field.map(SolarWindMagneticField::bt).orElse(null),
                field.map(SolarWindMagneticField::bz).orElse(null));
    }

    NoaaScales toScales(Optional<ScalesDay> day) {
        return new NoaaScales(
                day.map(value -> "G" + level(value.geomagnetic())).orElse(null),
                day.map(value -> "S" + level(value.solarRadiation())).orElse(null),
                day.map(value -> "R" + level(value.radioBlackout())).orElse(null));
    }

    private String level(NoaaPayloads.Scale scale) {
        return scale == null || scale.level() == null ? "0" : scale.level();
    }

    private KpKind kind(String observed) {
        return switch (Optional.ofNullable(observed).orElse("").toLowerCase(Locale.ROOT)) {
            case "observed" -> KpKind.OBSERVED;
            case "estimated" -> KpKind.ESTIMATED;
            default -> KpKind.PREDICTED;
        };
    }

    private Verdict verdict(int maxProbability) {
        if (maxProbability >= HIGH_THRESHOLD) {
            return Verdict.HIGH;
        }
        return maxProbability >= POSSIBLE_THRESHOLD ? Verdict.POSSIBLE : Verdict.LOW;
    }

    private record City(String name, double latitude, double longitude) {
    }
}
