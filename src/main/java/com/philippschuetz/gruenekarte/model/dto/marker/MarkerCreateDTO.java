package com.philippschuetz.gruenekarte.model.dto.marker;

import io.swagger.v3.oas.annotations.media.Schema;
import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Represents a marker")
public class MarkerCreateDTO {
    @NotEmpty
    @Schema(description = "Name of the marker", example = "Example Marker")
    String name;
    @NotEmpty
    @Schema(description = "Description of the marker", example = "")
    String description;
    @Schema(description = "Url pointing to more information regarding the marker", example = "https://example.org")
    String url;
    @NotNull
    @Schema(description = "Latitude of the markers location", example = "52.588609271283715")
    Double latitude;
    @NotNull
    @Schema(description = "Longitude of the markers location", example = "13.295861913011052")
    Double longitude;
    @Schema(description = "List of TagIDs", example = "[1, 2, 3]")
    List<Long> tagIds;
    // ids of tags in a tag list, the ids are defined in the ui together with display names and icons
}
