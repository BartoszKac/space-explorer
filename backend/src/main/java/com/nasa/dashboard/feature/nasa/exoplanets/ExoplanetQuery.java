package com.nasa.dashboard.feature.nasa.exoplanets;

import com.nasa.dashboard.shared.error.InvalidRequestException;
import java.util.Locale;
import java.util.Optional;
import java.util.function.Predicate;

record ExoplanetQuery(Optional<String> search, Optional<String> method, boolean habitableOnly, ExoplanetSort sort, int page) {

    static final int PAGE_SIZE = 25;

    ExoplanetQuery {
        if (page < 1) {
            throw new InvalidRequestException("Page must be at least 1");
        }
        search = search.map(String::strip).filter(value -> !value.isEmpty());
        method = method.map(String::strip).filter(value -> !value.isEmpty());
    }

    Predicate<Exoplanet> filter() {
        Predicate<Exoplanet> matchesSearch = search
                .map(text -> text.toLowerCase(Locale.ROOT))
                .<Predicate<Exoplanet>>map(text -> planet -> contains(planet.name(), text) || contains(planet.hostStar(), text))
                .orElse(planet -> true);
        Predicate<Exoplanet> matchesMethod = method
                .<Predicate<Exoplanet>>map(value -> planet -> value.equals(planet.discoveryMethod()))
                .orElse(planet -> true);
        Predicate<Exoplanet> matchesHabitability = planet -> !habitableOnly || planet.potentiallyHabitable();
        return matchesSearch.and(matchesMethod).and(matchesHabitability);
    }

    private static boolean contains(String value, String text) {
        return value != null && value.toLowerCase(Locale.ROOT).contains(text);
    }
}
