package com.nasa.dashboard.feature.nasa.exoplanets;

import java.util.Optional;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nasa/exoplanets")
class ExoplanetController {

    private final ExoplanetService exoplanetService;

    ExoplanetController(ExoplanetService exoplanetService) {
        this.exoplanetService = exoplanetService;
    }

    @GetMapping
    ExoplanetPage find(
            @RequestParam Optional<String> search,
            @RequestParam Optional<String> method,
            @RequestParam(defaultValue = "false") boolean habitableOnly,
            @RequestParam(defaultValue = "NEWEST") ExoplanetSort sort,
            @RequestParam(defaultValue = "1") int page) {
        return exoplanetService.find(new ExoplanetQuery(search, method, habitableOnly, sort, page));
    }
}
