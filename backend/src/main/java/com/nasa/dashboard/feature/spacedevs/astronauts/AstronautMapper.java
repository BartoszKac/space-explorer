package com.nasa.dashboard.feature.spacedevs.astronauts;

import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Country;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Image;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Named;
import java.time.Duration;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class AstronautMapper {

    private static final double MINUTES_PER_HOUR = 60.0;

    Astronaut toAstronaut(AstronautPayload payload) {
        Optional<Country> country = Objects.requireNonNullElse(payload.nationality(), List.<Country>of()).stream().findFirst();
        Optional<Named> agency = Optional.ofNullable(payload.agency());
        return new Astronaut(
                payload.id(),
                payload.name(),
                agency.map(Named::name).orElse(null),
                agency.map(Named::abbrev).orElse(null),
                country.map(Country::name).orElse(null),
                country.map(Country::alpha2Code).orElse(null),
                payload.age(),
                Optional.ofNullable(payload.image()).map(Image::thumbnailUrl).orElse(null),
                Optional.ofNullable(payload.timeInSpace()).map(Duration::toDays).orElse(0L),
                Optional.ofNullable(payload.evaTime()).map(duration -> duration.toMinutes() / MINUTES_PER_HOUR).orElse(0.0),
                payload.bio(),
                payload.wiki(),
                payload.firstFlight(),
                payload.lastFlight());
    }
}
