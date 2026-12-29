package com.philippschuetz.gruenekarte.exception.utils;

import com.philippschuetz.gruenekarte.exception.BadRequestException;
import com.philippschuetz.gruenekarte.exception.ConflictException;
import com.philippschuetz.gruenekarte.exception.ObjectNotFoundException;
import lombok.AccessLevel;
import lombok.NoArgsConstructor;

@NoArgsConstructor(access = AccessLevel.PRIVATE)
public final class ExceptionUtils {
    private static final String ALREADY_EXISTS_TEMPLATE = "%s already exists!";
    private static final String NOT_FOUND_TEMPLATE = "%s with id %s couldn't be found!";

    public static BadRequestException badRequest(String message) {
        return new BadRequestException(message);
    }

    public static ConflictException conflictAlreadyExists(String entityName) {
        return new ConflictException(String.format(ALREADY_EXISTS_TEMPLATE, entityName));
    }

    public static ObjectNotFoundException entityNotFound(String entityName, Long id) {
        return new ObjectNotFoundException(String.format(NOT_FOUND_TEMPLATE, entityName, id));
    }

    public static ObjectNotFoundException entityNotFound(String entityName, String id) {
        return new ObjectNotFoundException(String.format(NOT_FOUND_TEMPLATE, entityName, id));
    }

    public static ObjectNotFoundException routeNotFound() {
        return new ObjectNotFoundException("Route wasn't found");
    }

    // Auth-specific
    public static BadRequestException authInvalidCredentials() {
        return new BadRequestException("Invalid username or password");
    }

    public static BadRequestException authInvalidOtpToken() {
        return new BadRequestException("Invalid or expired OTP token");
    }

    public static BadRequestException authInvalidOtpCode() {
        return new BadRequestException("Invalid OTP code");
    }

    public static BadRequestException authTotpNotSetup() {
        return new BadRequestException("2FA setup not initiated");
    }

    public static BadRequestException authTotpAlreadyDisabled() {
        return new BadRequestException("2FA is not enabled");
    }

    public static BadRequestException registrationDisabled() {
        return new BadRequestException("Registration is currently disabled");
    }

    public static BadRequestException authWrongPassword() {
        return new BadRequestException("Current password is incorrect");
    }
}
