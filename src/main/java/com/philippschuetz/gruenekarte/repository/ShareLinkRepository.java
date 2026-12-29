package com.philippschuetz.gruenekarte.repository;

import com.philippschuetz.gruenekarte.model.entity.ShareLink;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ShareLinkRepository extends JpaRepository<ShareLink, Long> {
    Optional<ShareLink> findShareLinkByShareToken(String shareToken);

    Boolean existsShareLinkByShareToken(String shareToken);
}
