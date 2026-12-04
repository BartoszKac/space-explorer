package com.nasa.dashboard.feature.noaa.aurora;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/noaa/aurora")
class AuroraController {

    private final AuroraService auroraService;

    AuroraController(AuroraService auroraService) {
        this.auroraService = auroraService;
    }

    @GetMapping
    AuroraReport get() {
        return auroraService.report();
    }
}
