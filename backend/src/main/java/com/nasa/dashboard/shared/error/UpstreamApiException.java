package com.nasa.dashboard.shared.error;

import org.springframework.http.HttpStatusCode;

public class UpstreamApiException extends RuntimeException {

    private final HttpStatusCode upstreamStatus;

    public UpstreamApiException(String source, HttpStatusCode upstreamStatus) {
        super(source + " responded with status " + upstreamStatus.value());
        this.upstreamStatus = upstreamStatus;
    }

    public HttpStatusCode upstreamStatus() {
        return upstreamStatus;
    }
}
