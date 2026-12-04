package com.nasa.dashboard;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class NasaDashboardApplication {

    public static void main(String[] args) {
        SpringApplication.run(NasaDashboardApplication.class, args);
    }
}
