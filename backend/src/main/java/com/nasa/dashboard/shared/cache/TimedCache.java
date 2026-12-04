package com.nasa.dashboard.shared.cache;

import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.function.Supplier;

public final class TimedCache<T> {

    private final Duration ttl;
    private final Clock clock;
    private T value;
    private Instant expiresAt = Instant.MIN;

    public TimedCache(Duration ttl) {
        this(ttl, Clock.systemUTC());
    }

    TimedCache(Duration ttl, Clock clock) {
        this.ttl = ttl;
        this.clock = clock;
    }

    public synchronized T get(Supplier<T> loader) {
        Instant now = clock.instant();
        if (value == null || now.isAfter(expiresAt)) {
            value = loader.get();
            expiresAt = now.plus(ttl);
        }
        return value;
    }
}
