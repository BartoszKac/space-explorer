package com.nasa.dashboard.feature.noaa;

import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "noaa")
public record NoaaProperties(String apiUrl, Duration auroraCacheTtl) {
}
