package com.nasa.dashboard.feature.spacedevs.launches;

import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Country;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Image;
import com.nasa.dashboard.feature.spacedevs.CommonPayloads.Named;
import com.nasa.dashboard.feature.spacedevs.launches.LaunchPayload.Mission;
import com.nasa.dashboard.feature.spacedevs.launches.LaunchPayload.Pad;
import com.nasa.dashboard.feature.spacedevs.launches.LaunchPayload.Provider;
import com.nasa.dashboard.feature.spacedevs.launches.LaunchPayload.Rocket;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class LaunchMapper {

    Launch toLaunch(LaunchPayload payload) {
        Optional<Mission> mission = Optional.ofNullable(payload.mission());
        Optional<Pad> pad = Optional.ofNullable(payload.pad());
        Optional<Provider> provider = Optional.ofNullable(payload.provider());
        return new Launch(
                payload.id(),
                payload.name(),
                Optional.ofNullable(payload.status()).map(Named::name).orElse(null),
                Optional.ofNullable(payload.status()).map(Named::abbrev).orElse(null),
                payload.net(),
                payload.windowStart(),
                payload.windowEnd(),
                payload.probability(),
                blankToNull(payload.weatherConcerns()),
                provider.map(Provider::name).orElse(null),
                provider.map(Provider::type).map(Named::name).orElse(null),
                Optional.ofNullable(payload.rocket()).map(Rocket::configuration).map(LaunchPayload.Configuration::fullName).orElse(null),
                mission.map(Mission::name).orElse(null),
                mission.map(Mission::description).orElse(null),
                mission.map(Mission::type).orElse(null),
                mission.map(Mission::orbit).map(Named::name).orElse(null),
                pad.map(Pad::name).orElse(null),
                pad.map(Pad::location).map(Named::name).orElse(null),
                pad.map(Pad::country).map(Country::alpha2Code).orElse(null),
                pad.map(Pad::mapUrl).orElse(null),
                Optional.ofNullable(payload.image()).map(Image::imageUrl).orElse(null),
                payload.webcastLive());
    }

    private String blankToNull(String value) {
        return value == null || value.isBlank() ? null : value;
    }
}
