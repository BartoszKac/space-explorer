package com.nasa.dashboard.feature.nasa;

import com.nasa.dashboard.shared.http.UpstreamClientFactory;
import java.util.Map;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class NasaClient {

    private static final String SOURCE = "NASA API";
    private static final String API_KEY_PARAM = "api_key";

    private final RestClient restClient;
    private final String apiKey;

    NasaClient(UpstreamClientFactory clientFactory, NasaProperties properties) {
        this.restClient = clientFactory.create(SOURCE, properties.apiUrl());
        this.apiKey = properties.apiKey();
    }

    public <T> T get(String path, Map<String, String> queryParams, ParameterizedTypeReference<T> responseType) {
        return restClient.get()
                .uri(uriBuilder -> {
                    uriBuilder.path(path).queryParam(API_KEY_PARAM, apiKey);
                    queryParams.forEach((name, value) -> uriBuilder.queryParam(name, value));
                    return uriBuilder.build();
                })
                .retrieve()
                .body(responseType);
    }
}
