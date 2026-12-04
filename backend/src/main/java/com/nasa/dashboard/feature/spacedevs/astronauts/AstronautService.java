package com.nasa.dashboard.feature.spacedevs.astronauts;

import com.nasa.dashboard.feature.spacedevs.PagedPayload;
import com.nasa.dashboard.feature.spacedevs.SpaceDevsClient;
import com.nasa.dashboard.feature.spacedevs.SpaceDevsProperties;
import com.nasa.dashboard.shared.cache.TimedCache;
import java.util.Comparator;
import java.util.List;
import java.util.Map;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;

@Service
class AstronautService {

    private static final String PATH = "/astronauts/";
    private static final String LIMIT = "50";

    private final SpaceDevsClient client;
    private final AstronautMapper mapper;
    private final TimedCache<List<Astronaut>> cache;

    AstronautService(SpaceDevsClient client, AstronautMapper mapper, SpaceDevsProperties properties) {
        this.client = client;
        this.mapper = mapper;
        this.cache = new TimedCache<>(properties.astronautsCacheTtl());
    }

    List<Astronaut> inSpace() {
        return cache.get(this::load);
    }

    private List<Astronaut> load() {
        PagedPayload<AstronautPayload> payload = client.get(PATH, Map.of("in_space", "true", "limit", LIMIT), new ParameterizedTypeReference<>() {
        });
        return payload.results().stream()
                .filter(AstronautPayload::isHuman)
                .map(mapper::toAstronaut)
                .sorted(Comparator.comparing(Astronaut::currentMissionLaunch, Comparator.nullsLast(Comparator.naturalOrder())))
                .toList();
    }
}
