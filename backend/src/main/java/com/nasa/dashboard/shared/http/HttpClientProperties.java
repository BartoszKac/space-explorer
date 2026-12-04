package com.nasa.dashboard.shared.http;

import java.time.Duration;
import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties(prefix = "app.http")
public record HttpClientProperties(Duration timeout) {
}
