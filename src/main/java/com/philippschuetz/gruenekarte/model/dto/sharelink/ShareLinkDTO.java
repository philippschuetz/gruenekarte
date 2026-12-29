package com.philippschuetz.gruenekarte.model.dto.sharelink;

import io.swagger.v3.oas.annotations.media.Schema;
import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.util.List;

@Data
@NoArgsConstructor
@AllArgsConstructor
@Schema(description = "Represents a ShareLink")
public class ShareLinkDTO {
    @Schema(description = "Unique identifier of the sharelink")
    Long id;
    @Schema(description = "Identifier token used in share urls", example = "mLkAphyj5dWg")
    String shareToken;
    @Schema(description = "Name of the sharelink", example = "Example ShareLink")
    String name;
    @Schema(description = "Latitude of the focus location")
    Double latitude;
    @Schema(description = "Longitude of the focus location")
    Double longitude;
    @Schema(description = "Zoom setting for the focus location")
    Long zoom;
    @Schema(description = "List of TagIDs to select", example = "[1, 2, 3]")
    List<Long> tagIds;
    // ids of tags in a tag list, the ids are defined in the ui together with display names and icons
    @Schema(description = "If clicks should be tracked", example = "true")
    Boolean countClicks;
    @Schema(description = "Current click count", example = "0")
    Long clicksCount;
}
