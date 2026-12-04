package com.nasa.dashboard.feature.nasa.asteroids;

import com.nasa.dashboard.feature.nasa.NasaClient;
import com.nasa.dashboard.shared.time.DateRange;
import java.time.LocalDate;
import java.util.Map;
import java.util.Optional;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;

@Service
class AsteroidService {

    private static final String FEED_PATH = "/neo/rest/v1/feed";
    private static final String DETAILS_PATH = "/neo/rest/v1/neo/";
    private static final int MAX_FEED_DAYS = 7;

    private final NasaClient nasaClient;
    private final AsteroidMapper asteroidMapper;
    private final AsteroidDetailsMapper detailsMapper;

    AsteroidService(NasaClient nasaClient, AsteroidMapper asteroidMapper, AsteroidDetailsMapper detailsMapper) {
        this.nasaClient = nasaClient;
        this.asteroidMapper = asteroidMapper;
        this.detailsMapper = detailsMapper;
    }

    AsteroidFeed fetchFeed(Optional<LocalDate> startDate, Optional<LocalDate> endDate) {
        LocalDate start = startDate.orElseGet(LocalDate::now);
        DateRange range = new DateRange(start, endDate.orElse(start)).requireMaxLength(MAX_FEED_DAYS);
        Map<String, String> params = Map.of(
                "start_date", range.start().toString(),
                "end_date", range.end().toString());
        NeoFeedPayload payload = nasaClient.get(FEED_PATH, params, new ParameterizedTypeReference<>() {
        });
        return AsteroidFeed.of(range, asteroidMapper.toAsteroids(payload));
    }

    AsteroidDetails fetchDetails(String id) {
        NeoDetailsPayload payload = nasaClient.get(DETAILS_PATH + id, Map.of(), new ParameterizedTypeReference<>() {
        });
        return detailsMapper.toDetails(payload, LocalDate.now());
    }
}
