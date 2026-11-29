package com.philippschuetz.gruenekarte.repository;

import com.philippschuetz.gruenekarte.model.entity.Marker;
import org.springframework.data.jpa.repository.JpaRepository;

public interface MarkerRepository extends JpaRepository<Marker, Long> {
}
