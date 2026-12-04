package com.nasa.dashboard.feature.iss.live;

import com.nasa.dashboard.shared.error.UpstreamApiException;
import java.time.Clock;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.stream.LongStream;
import org.springframework.stereotype.Service;
import org.springframework.web.client.RestClientException;

@Service
class IssService {

    private static final Duration STEP = Duration.ofMinutes(5);
    private static final int POINTS_PER_SIDE = 10;

    private final WhereTheIssClient primaryClient;
    private final OpenNotifyClient fallbackClient;
    private final Clock clock = Clock.systemUTC();

    IssService(WhereTheIssClient primaryClient, OpenNotifyClient fallbackClient) {
        this.primaryClient = primaryClient;
        this.fallbackClient = fallbackClient;
    }

    IssPosition currentPosition() {
        try {
            return IssPosition.from(primaryClient.currentPosition());
        } catch (RestClientException | UpstreamApiException primaryFailure) {
            return fallbackClient.currentPosition();
        }
    }

    IssTrack track() {
        Instant now = clock.instant();
        return new IssTrack(positions(now, -POINTS_PER_SIDE, 0), positions(now, 1, POINTS_PER_SIDE + 1));
    }

    private List<IssPosition> positions(Instant now, int fromStep, int toStep) {
        List<Long> timestamps = LongStream.range(fromStep, toStep)
                .mapToObj(step -> now.plus(STEP.multipliedBy(step)).getEpochSecond())
                .toList();
        return primaryClient.positionsAt(timestamps).stream().map(IssPosition::from).toList();
    }
}
