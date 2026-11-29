package com.philippschuetz.gruenekarte.exception.handler;

import com.philippschuetz.gruenekarte.exception.BadRequestException;
import com.philippschuetz.gruenekarte.exception.ConflictException;
import com.philippschuetz.gruenekarte.exception.ObjectNotFoundException;
import jakarta.annotation.Nullable;
import jakarta.servlet.http.HttpServletRequest;
import jakarta.validation.ConstraintViolationException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.security.authentication.BadCredentialsException;
import org.springframework.security.authorization.AuthorizationDeniedException;
import org.springframework.validation.BindingResult;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.net.URI;
import java.nio.file.AccessDeniedException;
import java.util.Map;
import java.util.Objects;
import java.util.stream.Collectors;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(BadRequestException.class)
    public ResponseEntity<ProblemDetail> handleValidationExceptions(BadRequestException ex, final HttpServletRequest request) {
        return errorResponse(
                HttpStatus.BAD_REQUEST,
                ex.getMessage(),
                "Bad Request",
                request,
                null
        );
    }

    @ExceptionHandler(ConflictException.class)
    public ResponseEntity<ProblemDetail> handleValidationExceptions(ConflictException ex, final HttpServletRequest request) {
        return errorResponse(
                HttpStatus.CONFLICT,
                ex.getMessage(),
                "Conflict",
                request,
                null
        );
    }

    @ExceptionHandler(Throwable.class)
    public ResponseEntity<?> handleServerError(final Throwable __, final HttpServletRequest request) {
        return errorResponse(
                HttpStatus.INTERNAL_SERVER_ERROR,
                "Internal Server Error",
                "Internal Server Error",
                request,
                null
        );
    }

    @ExceptionHandler(BadCredentialsException.class)
    public ResponseEntity<ProblemDetail> handleBadCredentials(BadCredentialsException ex, final HttpServletRequest request) {
        return errorResponse(
                HttpStatus.UNAUTHORIZED,
                ex.getMessage(),
                "Wrong Credentials",
                request,
                null
        );
    }

    @ExceptionHandler(AccessDeniedException.class)
    public ResponseEntity<ProblemDetail> handleAccessDenied(AccessDeniedException ex, final HttpServletRequest request) {
        return errorResponse(
                HttpStatus.FORBIDDEN,
                ex.getMessage(),
                "Access Denied",
                request,
                null
        );
    }

    @ExceptionHandler(ObjectNotFoundException.class)
    public ResponseEntity<ProblemDetail> handleNotFound(ObjectNotFoundException ex, final HttpServletRequest request) {
        return errorResponse(
                HttpStatus.NOT_FOUND,
                ex.getMessage(),
                "Resource not found",
                request,
                null
        );
    }

    @ExceptionHandler(AuthorizationDeniedException.class)
    public ResponseEntity<ProblemDetail> handleAuthorizationDenied(AuthorizationDeniedException ex, final HttpServletRequest request) {
        return errorResponse(
                HttpStatus.UNAUTHORIZED,
                ex.getMessage(),
                "Unauthorized",
                request,
                null
        );
    }

    @ExceptionHandler(MethodArgumentNotValidException.class)
    public ResponseEntity<ProblemDetail> handleValidationExceptions(MethodArgumentNotValidException ex, final HttpServletRequest request) {
        return errorResponse(request, ex.getBindingResult());
    }

    @ExceptionHandler(ConstraintViolationException.class)
    public ResponseEntity<ProblemDetail> handleNotFound(ConstraintViolationException ex, final HttpServletRequest request) {
        return errorResponse(
                HttpStatus.BAD_REQUEST,
                ex.getMessage(),
                "Validation failed",
                request,
                null
        );
    }

    private ResponseEntity<ProblemDetail> errorResponse(final HttpStatus status,
                                                        final String message,
                                                        final @Nullable String title,
                                                        final @Nullable HttpServletRequest request,
                                                        final @Nullable Map<String, Object> properties) {
        final var body = ProblemDetail.forStatusAndDetail(status, message);
        if (title != null) {
            body.setTitle(title);
        }
        if (request != null) {
            body.setInstance(URI.create(request.getRequestURI()));
        }
        if (properties != null) {
            body.setProperties(properties);
        }

//        return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(body);
        return ResponseEntity.status(status).body(body);
    }

    private ResponseEntity<ProblemDetail> errorResponse(final @Nullable HttpServletRequest request,
                                                        final @Nullable BindingResult bindingResult) {
        final var body = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, "Validation failed");
        body.setTitle("Client Error");
        body.setInstance(URI.create(request.getRequestURI()));
        body.setProperties(bindingResult.getFieldErrors()
                .stream()
                .collect(Collectors.toMap(
                        FieldError::getField,
                        error -> Objects.requireNonNullElse(
                                error.getDefaultMessage(),
                                "Invalid value"
                        ),
                        (first, second) -> first
                )));

        return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(body);
    }
}
