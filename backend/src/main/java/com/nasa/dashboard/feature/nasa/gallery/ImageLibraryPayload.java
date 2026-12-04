package com.nasa.dashboard.feature.nasa.gallery;

import com.fasterxml.jackson.annotation.JsonAlias;
import java.time.OffsetDateTime;
import java.util.List;

record ImageLibraryPayload(Collection collection) {

    record Collection(Metadata metadata, List<Item> items) {
    }

    record Metadata(@JsonAlias("total_hits") long totalHits) {
    }

    record Item(List<ItemData> data, List<Link> links) {
    }

    record ItemData(
            @JsonAlias("nasa_id") String nasaId,
            String title,
            String description,
            String center,
            String photographer,
            @JsonAlias("secondary_creator") String secondaryCreator,
            @JsonAlias("date_created") OffsetDateTime dateCreated,
            List<String> keywords) {
    }

    record Link(String href, String rel) {
    }
}
