package com.nasa.dashboard.feature.nasa.epic;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;
import org.springframework.format.annotation.DateTimeFormat;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/nasa/epic")
class EpicController {

    private final EpicService epicService;

    EpicController(EpicService epicService) {
        this.epicService = epicService;
    }

    @GetMapping
    List<EarthImage> get(@RequestParam @DateTimeFormat(iso = DateTimeFormat.ISO.DATE) Optional<LocalDate> date) {
        return epicService.fetch(date);
    }
}
