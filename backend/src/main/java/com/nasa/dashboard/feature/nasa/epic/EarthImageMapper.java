package com.nasa.dashboard.feature.nasa.epic;

import com.nasa.dashboard.feature.nasa.NasaProperties;
import java.time.LocalDateTime;
import java.time.format.DateTimeFormatter;
import org.springframework.stereotype.Component;

@Component
class EarthImageMapper {

    private static final DateTimeFormatter SOURCE_FORMAT = DateTimeFormatter.ofPattern("yyyy-MM-dd HH:mm:ss");
    private static final DateTimeFormatter ARCHIVE_PATH_FORMAT = DateTimeFormatter.ofPattern("yyyy/MM/dd");

    private final String archiveUrl;

    EarthImageMapper(NasaProperties properties) {
        this.archiveUrl = properties.epicArchiveUrl();
    }

    EarthImage toEarthImage(EpicPayload payload) {
        LocalDateTime takenAt = LocalDateTime.parse(payload.date(), SOURCE_FORMAT);
        return new EarthImage(
                payload.identifier(),
                payload.caption(),
                takenAt,
                imageUrl(takenAt, payload.image()),
                payload.centroidCoordinates());
    }

    private String imageUrl(LocalDateTime takenAt, String image) {
        return "%s/%s/jpg/%s.jpg".formatted(archiveUrl, takenAt.format(ARCHIVE_PATH_FORMAT), image);
    }
}
