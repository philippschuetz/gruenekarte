package com.philippschuetz.gruenekarte.service;

import com.philippschuetz.gruenekarte.exception.utils.ExceptionUtils;
import com.philippschuetz.gruenekarte.model.dto.marker.MarkerCreateDTO;
import com.philippschuetz.gruenekarte.model.dto.marker.MarkerDTO;
import com.philippschuetz.gruenekarte.model.dto.marker.MarkerUpdateDTO;
import com.philippschuetz.gruenekarte.model.entity.Marker;
import com.philippschuetz.gruenekarte.repository.MarkerRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class MarkerService {
    private final MarkerRepository markerRepository;
    private final ModelMapper modelMapper;

    public List<MarkerDTO> getAllMarkers() {
        return this.markerRepository.findAll().stream().map(marker -> modelMapper.map(marker, MarkerDTO.class)).toList();
    }

    @PreAuthorize("@access.canAccessFeature(authentication)")
    public MarkerDTO createMarker(MarkerCreateDTO markerCreateDTO) {
        var marker = modelMapper.map(markerCreateDTO, Marker.class);
        marker.setTagIds(markerCreateDTO.getTagIds().stream().sorted().toList());
        markerRepository.save(marker);
        return modelMapper.map(marker, MarkerDTO.class);
    }

    @PreAuthorize("@access.canAccessFeature(authentication)")
    public MarkerDTO updateMarker(MarkerUpdateDTO markerUpdateDTO, Long id) {
        final var marker = markerRepository.findById(id).orElseThrow(() -> ExceptionUtils.entityNotFound("Marker", id));
        marker.setName(markerUpdateDTO.getName());
        marker.setDescription(markerUpdateDTO.getDescription());
        marker.setUrl(markerUpdateDTO.getUrl());
        marker.setTagIds(markerUpdateDTO.getTagIds().stream().sorted().toList());
        return modelMapper.map(markerRepository.save(marker), MarkerDTO.class);
    }

    @PreAuthorize("@access.canAccessFeature(authentication)")
    public void deleteMarker(Long id) {
        this.markerRepository.deleteById(id);
    }

}
