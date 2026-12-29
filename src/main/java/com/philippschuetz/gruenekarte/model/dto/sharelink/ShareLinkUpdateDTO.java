package com.philippschuetz.gruenekarte.model.dto.sharelink;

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
@Schema(description = "Represents a ShareLink")
public class ShareLinkUpdateDTO {
    @NotEmpty
    @Schema(description = "Name of the sharelink", example = "Example ShareLink")
    String name;
    @NotNull
    @Schema(description = "Latitude of the focus location")
    Double latitude;
    @NotNull
    @Schema(description = "Longitude of the focus location")
    Double longitude;
    @NotNull
    @Schema(description = "Zoom setting for the focus location")
    Long zoom;
    @NotNull
    @Schema(description = "List of TagIDs to select", example = "[1, 2, 3]")
    List<Long> tagIds;
    // ids of tags in a tag list, the ids are defined in the ui together with display names and icons
    @Schema(description = "If clicks should be tracked", example = "true")
    Boolean countClicks;
}
