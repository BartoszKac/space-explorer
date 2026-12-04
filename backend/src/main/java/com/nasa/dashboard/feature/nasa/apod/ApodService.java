package com.nasa.dashboard.feature.nasa.apod;

import com.nasa.dashboard.shared.error.InvalidRequestException;
import com.nasa.dashboard.feature.nasa.NasaClient;
import java.time.LocalDate;
import java.util.Map;
import java.util.Optional;
import org.springframework.core.ParameterizedTypeReference;
import org.springframework.stereotype.Service;

@Service
class ApodService {

    private static final String PATH = "/planetary/apod";
    private static final LocalDate FIRST_APOD_DATE = LocalDate.of(1995, 6, 16);

    private final NasaClient nasaClient;

    ApodService(NasaClient nasaClient) {
        this.nasaClient = nasaClient;
    }

    Apod fetch(Optional<LocalDate> date) {
        date.ifPresent(this::validate);
        Map<String, String> params = date.map(value -> Map.of("date", value.toString())).orElseGet(Map::of);
        return nasaClient.get(PATH, params, new ParameterizedTypeReference<>() {
        });
    }

    private void validate(LocalDate date) {
        if (date.isBefore(FIRST_APOD_DATE) || date.isAfter(LocalDate.now())) {
            throw new InvalidRequestException("Date must be between " + FIRST_APOD_DATE + " and today");
        }
    }
}
