package com.nasa.dashboard.feature.nasa.gallery;

import com.nasa.dashboard.feature.nasa.gallery.ImageLibraryPayload.Item;
import com.nasa.dashboard.feature.nasa.gallery.ImageLibraryPayload.ItemData;
import com.nasa.dashboard.feature.nasa.gallery.ImageLibraryPayload.Link;
import java.util.List;
import java.util.Objects;
import java.util.Optional;
import org.springframework.stereotype.Component;

@Component
class GalleryMapper {

    private static final String PREVIEW_REL = "preview";
    private static final String MEDIUM_SUFFIX = "~medium.jpg";
    private static final String THUMB_SUFFIX = "~thumb.jpg";

    Optional<GalleryImage> toImage(Item item) {
        Optional<ItemData> data = Objects.requireNonNullElse(item.data(), List.<ItemData>of()).stream().findFirst();
        Optional<String> preview = previewUrl(item.links());
        if (data.isEmpty() || preview.isEmpty()) {
            return Optional.empty();
        }
        return Optional.of(toImage(data.get(), preview.get()));
    }

    private GalleryImage toImage(ItemData data, String previewUrl) {
        return new GalleryImage(
                data.nasaId(),
                data.title(),
                data.description(),
                data.center(),
                Optional.ofNullable(data.photographer()).orElse(data.secondaryCreator()),
                data.dateCreated(),
                Objects.requireNonNullElse(data.keywords(), List.of()),
                previewUrl,
                previewUrl.replace(THUMB_SUFFIX, MEDIUM_SUFFIX));
    }

    private Optional<String> previewUrl(List<Link> links) {
        return Objects.requireNonNullElse(links, List.<Link>of()).stream()
                .filter(link -> PREVIEW_REL.equals(link.rel()))
                .map(Link::href)
                .findFirst();
    }
}
