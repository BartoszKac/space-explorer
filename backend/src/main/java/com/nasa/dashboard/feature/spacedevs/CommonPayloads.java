package com.nasa.dashboard.feature.spacedevs;

import com.fasterxml.jackson.annotation.JsonAlias;

public final class CommonPayloads {

    private CommonPayloads() {
    }

    public record Named(String name, String abbrev) {
    }

    public record Image(@JsonAlias("image_url") String imageUrl, @JsonAlias("thumbnail_url") String thumbnailUrl) {
    }

    public record Country(String name, @JsonAlias("alpha_2_code") String alpha2Code) {
    }
}
