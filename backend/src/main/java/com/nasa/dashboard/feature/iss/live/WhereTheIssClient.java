package com.nasa.dashboard.feature.iss.live;

import com.nasa.dashboard.feature.iss.IssProperties;
import com.nasa.dashboard.shared.http.UpstreamClientFactory;
import java.util.List;
import java.util.Objects;
import java.util.stream.Collectors;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
class WhereTheIssClient {

    private static final String SOURCE = "Where the ISS at";
    private static final String ISS_PATH = "/v1/satellites/25544";

    private final RestClient restClient;

    WhereTheIssClient(UpstreamClientFactory clientFactory, IssProperties properties) {
        this.restClient = clientFactory.create(SOURCE, properties.apiUrl(), properties.timeout());
    }

    IssPayload currentPosition() {
        return restClient.get()
                .uri(uriBuilder -> uriBuilder.path(ISS_PATH).queryParam("units", "kilometers").build())
                .retrieve()
                .body(IssPayload.class);
    }

    List<IssPayload> positionsAt(List<Long> timestamps) {
        String joined = timestamps.stream().map(String::valueOf).collect(Collectors.joining(","));
        List<IssPayload> positions = restClient.get()
                .uri(uriBuilder -> uriBuilder.path(ISS_PATH + "/positions")
                        .queryParam("timestamps", joined)
                        .queryParam("units", "kilometers")
                        .build())
                .retrieve()
                .body(new ParameterizedTypeReference<>() {
                });
        return Objects.requireNonNullElse(positions, List.of());
    }
}
