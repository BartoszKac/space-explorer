package com.nasa.dashboard.feature.spacedevs;

import java.util.List;

public record PagedPayload<T>(int count, List<T> results) {
}
