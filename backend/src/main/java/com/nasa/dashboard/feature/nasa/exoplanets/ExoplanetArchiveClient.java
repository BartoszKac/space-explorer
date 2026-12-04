package com.nasa.dashboard.feature.nasa.exoplanets;

import com.nasa.dashboard.feature.nasa.NasaProperties;
import com.nasa.dashboard.shared.http.UpstreamClientFactory;
import java.util.List;
import java.util.Objects;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
class ExoplanetArchiveClient {

    private static final String SOURCE = "NASA Exoplanet Archive";
    private static final String QUERY = "select " + ExoplanetPayload.COLUMNS + " from pscomppars";

    private final RestClient restClient;

    ExoplanetArchiveClient(UpstreamClientFactory clientFactory, NasaProperties properties) {
        this.restClient = clientFactory.create(SOURCE, properties.exoplanetArchiveUrl());
    }

    List<ExoplanetPayload> fetchConfirmedPlanets() {
        List<ExoplanetPayload> planets = restClient.get()
                .uri(uriBuilder -> uriBuilder.path("/TAP/sync")
                        .queryParam("query", "{query}")
                        .queryParam("format", "json")
                        .build(QUERY))
                .retrieve()
                .body(new ParameterizedTypeReference<>() {
                });
        return Objects.requireNonNullElse(planets, List.of());
    }
}
