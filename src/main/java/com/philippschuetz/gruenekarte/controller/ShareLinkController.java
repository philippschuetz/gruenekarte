package com.philippschuetz.gruenekarte.controller;

import com.philippschuetz.gruenekarte.model.dto.sharelink.ShareLinkCreateDTO;
import com.philippschuetz.gruenekarte.model.dto.sharelink.ShareLinkDTO;
import com.philippschuetz.gruenekarte.model.dto.sharelink.ShareLinkUpdateDTO;
import com.philippschuetz.gruenekarte.service.ShareLinkService;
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

@Tag(name = "ShareLinks", description = "Manage ShareLinks")
@AllArgsConstructor
@RestController
@RequestMapping("/api/sharelinks")
public class ShareLinkController {
    private final ShareLinkService shareLinkService;

    @Operation(summary = "Get share links")
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "Share links found",
                    content = @Content(
                            mediaType = MediaType.APPLICATION_JSON_VALUE,
                            array = @ArraySchema(schema = @Schema(implementation = ShareLinkDTO.class))
                    )
            ),
    })

    @GetMapping()
    public List<ShareLinkDTO> getAllShareLinks() {
        return shareLinkService.getAllShareLinks();
    }

    @Operation(summary = "Get share link by share token")
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "Share link found",
                    content = @Content(
                            mediaType = MediaType.APPLICATION_JSON_VALUE,
                            schema = @Schema(implementation = ShareLinkDTO.class)
                    )
            ),
    })

    @GetMapping("{shareToken}")
    public ShareLinkDTO getShareLinkByShareToken(@PathVariable String shareToken, @RequestParam Boolean count) {
        return shareLinkService.getShareLinkByShareToken(shareToken, count);
    }

    @Operation(summary = "Create a new share link")
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "Share link created",
                    content = @Content(
                            mediaType = MediaType.APPLICATION_JSON_VALUE,
                            schema = @Schema(implementation = ShareLinkDTO.class)
                    )
            ),
    })
    @PostMapping
    public ShareLinkDTO createShareLink(@Valid @RequestBody ShareLinkCreateDTO request) {
        return shareLinkService.createShareLink(request);
    }

    @Operation(summary = "Update a share link")
    @ApiResponses(value = {
            @ApiResponse(
                    responseCode = "200",
                    description = "Share link updated",
                    content = @Content(
                            mediaType = MediaType.APPLICATION_JSON_VALUE,
                            schema = @Schema(implementation = ShareLinkDTO.class)
                    )
            ),
    })
    @PatchMapping("{id}")
    public ShareLinkDTO updateShareLink(@Valid @RequestBody ShareLinkUpdateDTO request, @PathVariable Long id) {
        return shareLinkService.updateShareLink(request, id);
    }

    @DeleteMapping("{id}")
    public void deleteMarker(@PathVariable Long id) {
        shareLinkService.deleteShareLink(id);
    }
}
