package com.philippschuetz.gruenekarte.model.entity;

import jakarta.persistence.*;
import lombok.Getter;
import lombok.Setter;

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
    @ElementCollection(fetch = FetchType.EAGER)
    private List<Long> tagIds;
}