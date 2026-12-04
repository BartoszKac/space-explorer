package com.nasa.dashboard.feature.nasa;

import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "nasa")
public record NasaProperties(
        String apiUrl,
        String apiKey,
        String epicArchiveUrl,
        String imageLibraryUrl,
        String exoplanetArchiveUrl,
        Duration exoplanetCacheTtl) {
}
