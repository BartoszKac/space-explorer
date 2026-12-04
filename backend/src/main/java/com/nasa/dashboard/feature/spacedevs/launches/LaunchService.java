package com.nasa.dashboard.feature.spacedevs.launches;

import com.nasa.dashboard.feature.spacedevs.PagedPayload;
import com.nasa.dashboard.feature.spacedevs.SpaceDevsClient;
import com.nasa.dashboard.feature.spacedevs.SpaceDevsProperties;
import com.nasa.dashboard.shared.cache.TimedCache;
import java.util.List;
import java.util.Map;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;

@Service
class LaunchService {

    private static final String PATH = "/launches/upcoming/";
    private static final String LIMIT = "20";

    private final SpaceDevsClient client;
    private final LaunchMapper mapper;
    private final TimedCache<List<Launch>> cache;

    LaunchService(SpaceDevsClient client, LaunchMapper mapper, SpaceDevsProperties properties) {
        this.client = client;
        this.mapper = mapper;
        this.cache = new TimedCache<>(properties.launchesCacheTtl());
    }

    List<Launch> upcoming() {
        return cache.get(this::load);
    }

    private List<Launch> load() {
        PagedPayload<LaunchPayload> payload = client.get(PATH, Map.of("limit", LIMIT), new ParameterizedTypeReference<>() {
        });
        return payload.results().stream().map(mapper::toLaunch).toList();
    }
}
