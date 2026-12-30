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
public class ShareLink {
    @Id
    @GeneratedValue(strategy = GenerationType.AUTO)
    private Long id;
    @Column(unique = true)
    private String shareToken;
    private String name;
    private Double latitude;
    private Double longitude;
    private Long zoom;
    @JdbcTypeCode(SqlTypes.ARRAY)
    @Column(columnDefinition = "BIGINT ARRAY")
    private List<Long> tagIds;
    private Boolean countClicks;
    private Long clicksCount = 0L;
}