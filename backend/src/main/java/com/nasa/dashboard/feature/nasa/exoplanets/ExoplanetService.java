package com.nasa.dashboard.feature.nasa.exoplanets;

import com.nasa.dashboard.feature.nasa.NasaProperties;
import com.nasa.dashboard.shared.cache.TimedCache;
import java.util.List;
import org.springframework.stereotype.Service;

@Service
class ExoplanetService {

    private final ExoplanetArchiveClient client;
    private final ExoplanetMapper mapper;
    private final TimedCache<ExoplanetCatalog> catalogCache;

    ExoplanetService(ExoplanetArchiveClient client, ExoplanetMapper mapper, NasaProperties properties) {
        this.client = client;
        this.mapper = mapper;
        this.catalogCache = new TimedCache<>(properties.exoplanetCacheTtl());
    }

    ExoplanetPage find(ExoplanetQuery query) {
        ExoplanetCatalog catalog = catalogCache.get(this::loadCatalog);
        List<Exoplanet> matching = catalog.planets().stream()
                .filter(query.filter())
                .sorted(query.sort().comparator())
                .toList();
        List<Exoplanet> pageItems = matching.stream()
                .skip((long) (query.page() - 1) * ExoplanetQuery.PAGE_SIZE)
                .limit(ExoplanetQuery.PAGE_SIZE)
                .toList();
        return new ExoplanetPage(catalog.stats(), query.page(), ExoplanetQuery.PAGE_SIZE, matching.size(), pageItems);
    }

    private ExoplanetCatalog loadCatalog() {
        return ExoplanetCatalog.of(client.fetchConfirmedPlanets().stream().map(mapper::toExoplanet).toList());
    }
}
