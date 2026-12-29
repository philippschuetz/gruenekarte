package com.philippschuetz.gruenekarte.service;

import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;

@Service
@RequiredArgsConstructor
@Slf4j
public class ShareTokenService {
    private final String ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    private final SecureRandom RANDOM = new SecureRandom();
    private final int TOKEN_LENGTH = 12;
    private final ShareLinkService shareLinkService;

    private String generate() {
        StringBuilder token = new StringBuilder(TOKEN_LENGTH);

        for (int i = 0; i < TOKEN_LENGTH; i++) {
            token.append(ALPHABET.charAt(
                    RANDOM.nextInt(ALPHABET.length())
            ));
        }

        return token.toString();
    }

    public String getUnique() {
        var token = "";
        do {
            token = generate();
        } while (shareLinkService.existsShareLinkByShareToken(generate()));
        return token;
    }
}
