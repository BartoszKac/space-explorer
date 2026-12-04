package com.nasa.dashboard.feature.iss.live;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/iss")
class IssController {

    private final IssService issService;

    IssController(IssService issService) {
        this.issService = issService;
    }

    @GetMapping("/position")
    IssPosition position() {
        return issService.currentPosition();
    }

    @GetMapping("/track")
    IssTrack track() {
        return issService.track();
    }
}
