package com.philippschuetz.gruenekarte.model.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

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
    @ElementCollection(fetch = FetchType.EAGER)
    private List<Long> tagIds;
    private Boolean countClicks;
    private Long clicksCount = 0L;
}