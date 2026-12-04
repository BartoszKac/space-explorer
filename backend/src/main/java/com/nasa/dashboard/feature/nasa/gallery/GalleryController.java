package com.nasa.dashboard.feature.nasa.gallery;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nasa/gallery")
class GalleryController {

    private final GalleryService galleryService;

    GalleryController(GalleryService galleryService) {
        this.galleryService = galleryService;
    }

    @GetMapping
    GallerySearchResult search(
            @RequestParam(defaultValue = "nebula") String query,
            @RequestParam(defaultValue = "1") int page) {
        return galleryService.search(query, page);
    }
}
