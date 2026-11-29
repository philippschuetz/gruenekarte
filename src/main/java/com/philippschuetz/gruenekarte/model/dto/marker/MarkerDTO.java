package com.philippschuetz.gruenekarte.model.dto.marker;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Represents a marker")
public class MarkerDTO {
    @Schema(description = "Unique identifier of the marker")
    Long id;
    @Schema(description = "Name of the marker", example = "Example Marker")
    String name;
    @Schema(description = "Description of the marker", example = "")
    String description;
    @Schema(description = "Url pointing to more information regarding the marker", example = "")
    String url;
    @Schema(description = "Latitude of the markers location")
    Double latitude;
    @Schema(description = "Longitude of the markers location")
    Double longitude;
    @Schema(description = "List of TagIDs", example = "[1, 2, 3]")
    List<Long> tagIds;
    // ids of tags in a tag list, the ids are defined in the ui together with display names and icons
}
