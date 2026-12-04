package com.nasa.dashboard.feature.nasa.gallery;

import java.util.List;

public record GallerySearchResult(
        String query,
        int page,
        int pageSize,
        long totalHits,
        List<GalleryImage> images) {
}
