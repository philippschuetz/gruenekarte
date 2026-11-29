package com.philippschuetz.gruenekarte;

import com.philippschuetz.gruenekarte.config.JwtConfig;
import com.philippschuetz.gruenekarte.config.UserConfig;
import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.EnableConfigurationProperties;
import org.springframework.scheduling.annotation.EnableScheduling;

@EnableScheduling
@SpringBootApplication
@EnableConfigurationProperties({UserConfig.class, JwtConfig.class})
public class GrueneKarteApplication {

    public static void main(String[] args) {
        SpringApplication.run(GrueneKarteApplication.class, args);
    }

}
