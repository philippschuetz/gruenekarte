package com.philippschuetz.gruenekarte.model.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;
import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import java.util.List;

@Getter
@Setter
@Entity
public class Marker {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    private String name;
    private String description;
    private String url;
    private Double latitude;
    private Double longitude;
    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(columnDefinition = "BIGINT ARRAY")
    private List<Long> tagIds;
}