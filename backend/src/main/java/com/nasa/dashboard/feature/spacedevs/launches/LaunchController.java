package com.nasa.dashboard.feature.spacedevs.launches;

import java.util.List;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/space-devs/launches")
class LaunchController {

    private final LaunchService launchService;

    LaunchController(LaunchService launchService) {
        this.launchService = launchService;
    }

    @GetMapping
    List<Launch> upcoming() {
        return launchService.upcoming();
    }
}
