package com.nasa.dashboard.shared.http;

import com.nasa.dashboard.shared.error.UpstreamApiException;
import java.net.http.HttpClient;
import java.time.Duration;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.client.JdkClientHttpRequestFactory;
import org.springframework.stereotype.Component;
import org.springframework.web.client.RestClient;

@Component
public class UpstreamClientFactory {

    private final RestClient.Builder builder;
    private final HttpClientProperties properties;

    UpstreamClientFactory(RestClient.Builder builder, HttpClientProperties properties) {
        this.builder = builder;
        this.properties = properties;
    }

    public RestClient create(String sourceName, String baseUrl) {
        return create(sourceName, baseUrl, properties.timeout());
    }

    public RestClient create(String sourceName, String baseUrl, Duration timeout) {
        return builder.clone()
                .baseUrl(baseUrl)
                .requestFactory(requestFactory(timeout))
                .defaultStatusHandler(HttpStatusCode::isError, (request, response) -> {
                    throw new UpstreamApiException(sourceName, response.getStatusCode());
                })
                .build();
    }

    private JdkClientHttpRequestFactory requestFactory(Duration timeout) {
        HttpClient httpClient = HttpClient.newBuilder()
                .connectTimeout(timeout)
                .followRedirects(HttpClient.Redirect.NORMAL)
                .build();
        JdkClientHttpRequestFactory factory = new JdkClientHttpRequestFactory(httpClient);
        factory.setReadTimeout(timeout);
        return factory;
    }
}
