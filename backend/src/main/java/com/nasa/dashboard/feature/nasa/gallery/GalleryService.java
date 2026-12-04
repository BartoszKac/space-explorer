package com.nasa.dashboard.feature.nasa.gallery;

import com.nasa.dashboard.shared.error.InvalidRequestException;
import java.util.List;
import java.util.Optional;
import org.springframework.stereotype.Service;

@Service
class GalleryService {

    private static final int PAGE_SIZE = 24;
    private static final int MAX_PAGE = 100;

    private final ImageLibraryClient client;
    private final GalleryMapper mapper;

    GalleryService(ImageLibraryClient client, GalleryMapper mapper) {
        this.client = client;
        this.mapper = mapper;
    }

    GallerySearchResult search(String query, int page) {
        validate(query, page);
        String normalizedQuery = query.strip();
        ImageLibraryPayload payload = client.searchImages(normalizedQuery, page, PAGE_SIZE);
        List<GalleryImage> images = payload.collection().items().stream()
                .map(mapper::toImage)
                .flatMap(Optional::stream)
                .toList();
        return new GallerySearchResult(normalizedQuery, page, PAGE_SIZE, payload.collection().metadata().totalHits(), images);
    }

    private void validate(String query, int page) {
        if (query.isBlank()) {
            throw new InvalidRequestException("Query must not be blank");
        }
        if (page < 1 || page > MAX_PAGE) {
            throw new InvalidRequestException("Page must be between 1 and " + MAX_PAGE);
        }
    }
}
