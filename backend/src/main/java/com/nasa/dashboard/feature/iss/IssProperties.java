package com.nasa.dashboard.feature.iss;

import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "iss")
public record IssProperties(String apiUrl, String fallbackApiUrl, Duration timeout) {
}
