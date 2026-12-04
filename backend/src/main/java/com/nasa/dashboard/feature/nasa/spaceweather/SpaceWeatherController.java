package com.nasa.dashboard.feature.nasa.spaceweather;

import java.time.LocalDate;
import java.util.Optional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nasa/space-weather")
class SpaceWeatherController {

    private final SpaceWeatherService spaceWeatherService;

    SpaceWeatherController(SpaceWeatherService spaceWeatherService) {
        this.spaceWeatherService = spaceWeatherService;
    }

    @GetMapping
    SpaceWeatherReport get(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Optional<LocalDate> startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Optional<LocalDate> endDate) {
        return spaceWeatherService.fetch(startDate, endDate);
    }
}
