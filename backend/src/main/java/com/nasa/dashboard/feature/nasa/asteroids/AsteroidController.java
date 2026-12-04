package com.nasa.dashboard.feature.nasa.asteroids;

import jakarta.validation.constraints.Pattern;
import java.time.LocalDate;
import java.util.Optional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nasa/asteroids")
class AsteroidController {

    private final AsteroidService asteroidService;

    AsteroidController(AsteroidService asteroidService) {
        this.asteroidService = asteroidService;
    }

    @GetMapping
    AsteroidFeed feed(
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Optional<LocalDate> startDate,
            @RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Optional<LocalDate> endDate) {
        return asteroidService.fetchFeed(startDate, endDate);
    }

    @GetMapping("/{id}")
    AsteroidDetails details(@PathVariable @Pattern(regexp = "\\d{1,10}") String id) {
        return asteroidService.fetchDetails(id);
    }
}
