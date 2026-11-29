package com.philippschuetz.gruenekarte.config;

import jakarta.validation.constraints.NotEmpty;
import org.springframework.boot.context.properties.ConfigurationProperties;

import java.util.Map;

@ConfigurationProperties(prefix = "gruenekarte")
public record UserConfig(
        @NotEmpty(message = "Users are not configured")
        Map<String, User> users
) {
    public record User(
            @NotEmpty String password
    ) {
    }
}
