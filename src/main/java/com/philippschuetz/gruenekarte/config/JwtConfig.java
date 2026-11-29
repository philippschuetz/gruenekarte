package com.philippschuetz.gruenekarte.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

import java.time.Duration;

@ConfigurationProperties(prefix = "gruenekarte.jwt")
public record JwtConfig(String secret, Duration expiry) {
}