package com.nasa.dashboard.feature.nasa.epic;

import com.fasterxml.jackson.annotation.JsonAlias;

record EpicPayload(
        String identifier,
        String caption,
        String image,
        String date,
        @JsonAlias("centroid_coordinates") Coordinates centroidCoordinates) {
}
