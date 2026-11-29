package com.philippschuetz.gruenekarte.controller;

import com.philippschuetz.gruenekarte.model.dto.marker.MarkerCreateDTO;
import com.philippschuetz.gruenekarte.model.dto.marker.MarkerDTO;
import com.philippschuetz.gruenekarte.model.dto.marker.MarkerUpdateDTO;
import com.philippschuetz.gruenekarte.service.MarkerService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.media.ArraySchema;
import io.swagger.v3.oas.annotations.media.Content;
import io.swagger.v3.oas.annotations.media.Schema;
import io.swagger.v3.oas.annotations.responses.ApiResponse;
import io.swagger.v3.oas.annotations.responses.ApiResponses;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.AllArgsConstructor;
import org.springframework.http.MediaType;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@Tag(name = "Markers", description = "Manage Markers")
@AllArgsConstructor
@RestController
@RequestMapping("/api/markers")
public class MarkerController {
    private final MarkerService markerService;

    @Operation(summary = "Get markers")
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "Markers found",
                    content = @Content(
                            mediaType = MediaType.APPLICATION_JSON_VALUE,
                            array = @ArraySchema(schema = @Schema(implementation = MarkerDTO.class))
                    )
            ),
    })

    @GetMapping()
    public List<MarkerDTO> getAllMarkers() {
        return markerService.getAllMarkers();
    }

    @Operation(summary = "Create a new marker")
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "Marker created",
                    content = @Content(
                            mediaType = MediaType.APPLICATION_JSON_VALUE,
                            schema = @Schema(implementation = MarkerDTO.class)
                    )
            ),
    })
    @PostMapping
    public MarkerDTO createMarker(@Valid @RequestBody MarkerCreateDTO request) {
        return markerService.createMarker(request);
    }

    @Operation(summary = "Update a marker")
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "Marker updated",
                    content = @Content(
                            mediaType = MediaType.APPLICATION_JSON_VALUE,
                            schema = @Schema(implementation = MarkerDTO.class)
                    )
            ),
    })
    @PatchMapping("{id}")
    public MarkerDTO updateMarker(@Valid @RequestBody MarkerUpdateDTO request, @PathVariable Long id) {
        return markerService.updateMarker(request, id);
    }

    @DeleteMapping("{id}")
    public void deleteMarker(@PathVariable Long id) {
        markerService.deleteMarker(id);
    }
}
