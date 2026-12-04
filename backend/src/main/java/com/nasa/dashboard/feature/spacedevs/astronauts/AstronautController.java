package com.nasa.dashboard.feature.spacedevs.astronauts;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/space-devs/astronauts")
class AstronautController {

    private final AstronautService astronautService;

    AstronautController(AstronautService astronautService) {
        this.astronautService = astronautService;
    }

    @GetMapping
    List<Astronaut> inSpace() {
        return astronautService.inSpace();
    }
}
