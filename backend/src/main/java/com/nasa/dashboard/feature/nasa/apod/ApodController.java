package com.nasa.dashboard.feature.nasa.apod;

import java.time.LocalDate;
import java.util.Optional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nasa/apod")
class ApodController {

    private final ApodService apodService;

    ApodController(ApodService apodService) {
        this.apodService = apodService;
    }

    @GetMapping
    Apod get(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Optional<LocalDate> date) {
        return apodService.fetch(date);
    }
}
