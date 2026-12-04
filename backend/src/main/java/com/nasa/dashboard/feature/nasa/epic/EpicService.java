package com.nasa.dashboard.feature.nasa.epic;

import com.nasa.dashboard.feature.nasa.NasaClient;
import java.time.LocalDate;
import java.util.List;
import java.util.Map;
import java.util.Optional;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;

@Service
class EpicService {

    private static final String LATEST_PATH = "/EPIC/api/natural";
    private static final String BY_DATE_PATH = "/EPIC/api/natural/date/";

    private final NasaClient nasaClient;
    private final EarthImageMapper earthImageMapper;

    EpicService(NasaClient nasaClient, EarthImageMapper earthImageMapper) {
        this.nasaClient = nasaClient;
        this.earthImageMapper = earthImageMapper;
    }

    List<EarthImage> fetch(Optional<LocalDate> date) {
        String path = date.map(value -> BY_DATE_PATH + value).orElse(LATEST_PATH);
        List<EpicPayload> payloads = nasaClient.get(path, Map.of(), new ParameterizedTypeReference<>() {
        });
        return payloads.stream().map(earthImageMapper::toEarthImage).toList();
    }
}
