package com.nasa.dashboard.feature.nasa.gallery;

import com.nasa.dashboard.feature.nasa.NasaProperties;
import com.nasa.dashboard.shared.http.UpstreamClientFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
class ImageLibraryClient {

    private static final String SOURCE = "NASA Image Library";

    private final RestClient restClient;

    ImageLibraryClient(UpstreamClientFactory clientFactory, NasaProperties properties) {
        this.restClient = clientFactory.create(SOURCE, properties.imageLibraryUrl());
    }

    ImageLibraryPayload searchImages(String query, int page, int pageSize) {
        return restClient.get()
                .uri(uriBuilder -> uriBuilder.path("/search")
                        .queryParam("q", query)
                        .queryParam("media_type", "image")
                        .queryParam("page", page)
                        .queryParam("page_size", pageSize)
                        .build())
                .retrieve()
                .body(ImageLibraryPayload.class);
    }
}
