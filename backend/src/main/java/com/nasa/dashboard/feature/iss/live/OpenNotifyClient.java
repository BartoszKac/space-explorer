package com.nasa.dashboard.feature.iss.live;

import com.fasterxml.jackson.annotation.JsonAlias;
import com.nasa.dashboard.feature.iss.IssProperties;
import com.nasa.dashboard.shared.http.UpstreamClientFactory;
import java.time.Instant;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
class OpenNotifyClient {

    private static final String SOURCE = "Open Notify";

    private final RestClient restClient;

    OpenNotifyClient(UpstreamClientFactory clientFactory, IssProperties properties) {
        this.restClient = clientFactory.create(SOURCE, properties.fallbackApiUrl(), properties.timeout());
    }

    IssPosition currentPosition() {
        IssNowPayload payload = restClient.get().uri("/iss-now.json").retrieve().body(IssNowPayload.class);
        return IssPosition.approximate(
                payload.position().latitude(),
                payload.position().longitude(),
                Instant.ofEpochSecond(payload.timestamp()));
    }

    record IssNowPayload(long timestamp, @JsonAlias("iss_position") Coordinates position) {
    }

    record Coordinates(double latitude, double longitude) {
    }
}
