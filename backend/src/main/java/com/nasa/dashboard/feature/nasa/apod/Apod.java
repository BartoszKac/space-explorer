package com.nasa.dashboard.feature.nasa.apod;

import com.fasterxml.jackson.annotation.JsonAlias;
import java.time.LocalDate;

public record Apod(
        LocalDate date,
        String title,
        String explanation,
        String url,
        @JsonAlias("hdurl") String hdUrl,
        @JsonAlias("media_type") String mediaType,
        String copyright) {
}
