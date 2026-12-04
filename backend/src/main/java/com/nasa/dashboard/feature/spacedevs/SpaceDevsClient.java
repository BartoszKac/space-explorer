package com.nasa.dashboard.feature.spacedevs;

import com.nasa.dashboard.shared.http.UpstreamClientFactory;
import java.util.Map;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class SpaceDevsClient {

    private static final String SOURCE = "Launch Library 2";

    private final RestClient restClient;

    SpaceDevsClient(UpstreamClientFactory clientFactory, SpaceDevsProperties properties) {
        this.restClient = clientFactory.create(SOURCE, properties.apiUrl());
    }

    public <T> T get(String path, Map<String, String> queryParams, ParameterizedTypeReference<T> responseType) {
        return restClient.get()
                .uri(uriBuilder -> {
                    uriBuilder.path(path).queryParam("mode", "normal");
                    queryParams.forEach((name, value) -> uriBuilder.queryParam(name, value));
                    return uriBuilder.build();
                })
                .retrieve()
                .body(responseType);
    }
}
