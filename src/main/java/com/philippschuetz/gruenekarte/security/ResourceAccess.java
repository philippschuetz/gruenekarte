package com.philippschuetz.gruenekarte.security;

import com.philippschuetz.gruenekarte.config.UserConfig;
import lombok.AllArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.stereotype.Component;

import java.util.List;
import java.util.UUID;

@Component("access")
@AllArgsConstructor
public class ResourceAccess {
    private final UserConfig userConfig;

    private static boolean matches(List<String> allowed, Object id) {
        if (allowed.contains("*")) return true;
        String target = normalize(id);
        return allowed.stream().anyMatch(entry -> normalize(entry).equals(target));
    }

    private static String normalize(Object value) {
        if (value instanceof UUID uuid) return uuid.toString();
        String s = String.valueOf(value).trim();
        try {
            return UUID.fromString(s).toString();
        } catch (IllegalArgumentException e) {
            return s;
        }
    }

    public boolean canAccessFeature(Authentication auth) {
        var user = userConfig.users().get(auth.getName());
        return user != null;
    }
}
