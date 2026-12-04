package com.nasa.dashboard.feature.iss.live;

import java.util.List;

public record IssTrack(List<IssPosition> past, List<IssPosition> future) {
}
