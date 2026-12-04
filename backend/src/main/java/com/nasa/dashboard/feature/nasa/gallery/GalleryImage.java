package com.nasa.dashboard.feature.nasa.gallery;

import java.time.OffsetDateTime;
import java.util.List;

public record GalleryImage(
        String nasaId,
        String title,
        String description,
        String center,
        String author,
        OffsetDateTime createdAt,
        List<String> keywords,
        String previewUrl,
        String fullUrl) {
}
