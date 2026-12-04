package com.nasa.dashboard.feature.spacedevs;

import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "space-devs")
public record SpaceDevsProperties(String apiUrl, Duration launchesCacheTtl, Duration astronautsCacheTtl) {
}
