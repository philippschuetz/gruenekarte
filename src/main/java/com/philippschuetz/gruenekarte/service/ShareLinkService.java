package com.philippschuetz.gruenekarte.service;

import com.philippschuetz.gruenekarte.exception.utils.ExceptionUtils;
import com.philippschuetz.gruenekarte.model.dto.sharelink.ShareLinkCreateDTO;
import com.philippschuetz.gruenekarte.model.dto.sharelink.ShareLinkDTO;
import com.philippschuetz.gruenekarte.model.dto.sharelink.ShareLinkUpdateDTO;
import com.philippschuetz.gruenekarte.model.entity.ShareLink;
import com.philippschuetz.gruenekarte.repository.ShareLinkRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.modelmapper.ModelMapper;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.stereotype.Service;

import java.security.SecureRandom;
import java.util.List;

@Service
@RequiredArgsConstructor
@Slf4j
public class ShareLinkService {
    private final ShareLinkRepository shareLinkRepository;
    private final String ALPHABET = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz";
    private final SecureRandom RANDOM = new SecureRandom();
    private final int TOKEN_LENGTH = 12;
    private final ModelMapper modelMapper;

    @PreAuthorize("@access.canAccessFeature(authentication)")
    public List<ShareLinkDTO> getAllShareLinks() {
        return this.shareLinkRepository.findAll().stream().map(shareLink -> modelMapper.map(shareLink, ShareLinkDTO.class)).toList();
    }

    public ShareLinkDTO getShareLinkByShareToken(String shareToken, Boolean countClick) {
        final var shareLink = this.shareLinkRepository.findShareLinkByShareToken(shareToken).orElseThrow(() -> ExceptionUtils.entityNotFound("ShareLink", shareToken));
        if (countClick) {
            incrementClickCount(shareLink.getId());
        }
        return modelMapper.map(shareLink, ShareLinkDTO.class);
    }

    public Boolean existsShareLinkByShareToken(String shareToken) {
        return this.shareLinkRepository.existsShareLinkByShareToken(shareToken);
    }

    private void incrementClickCount(Long id) { //TODO increment without fetching the whole entity
        final var shareLink = this.shareLinkRepository.findById(id).orElseThrow(() -> ExceptionUtils.entityNotFound("ShareLink", id));
        if (shareLink.getCountClicks()) {
            shareLink.setClicksCount(shareLink.getClicksCount() + 1);
        }
        shareLinkRepository.save(shareLink);
    }

    @PreAuthorize("@access.canAccessFeature(authentication)")
    public ShareLinkDTO createShareLink(ShareLinkCreateDTO shareLinkCreateDTO) {
        var shareLink = modelMapper.map(shareLinkCreateDTO, ShareLink.class);
        shareLink.setTagIds(shareLinkCreateDTO.getTagIds().stream().sorted().toList());
        shareLink.setShareToken(this.getUniqueShareToken());
        return modelMapper.map(shareLinkRepository.save(shareLink), ShareLinkDTO.class);
    }

    @PreAuthorize("@access.canAccessFeature(authentication)")
    public ShareLinkDTO updateShareLink(ShareLinkUpdateDTO shareLinkUpdateDTO, Long id) {
        final var shareLink = shareLinkRepository.findById(id).orElseThrow(() -> ExceptionUtils.entityNotFound("ShareLink", id));
        shareLink.setName(shareLinkUpdateDTO.getName());
        shareLink.setLatitude(shareLinkUpdateDTO.getLatitude());
        shareLink.setLongitude(shareLinkUpdateDTO.getLongitude());
        shareLink.setZoom(shareLinkUpdateDTO.getZoom());
        shareLink.setTagIds(shareLinkUpdateDTO.getTagIds().stream().sorted().toList());
        shareLink.setCountClicks(shareLinkUpdateDTO.getCountClicks());
        return modelMapper.map(shareLinkRepository.save(shareLink), ShareLinkDTO.class);
    }

    @PreAuthorize("@access.canAccessFeature(authentication)")
    public void deleteShareLink(Long id) {
        this.shareLinkRepository.deleteById(id);
    }

    private String generateShareToken() {
        StringBuilder token = new StringBuilder(TOKEN_LENGTH);

        for (int i = 0; i < TOKEN_LENGTH; i++) {
            token.append(ALPHABET.charAt(
                    RANDOM.nextInt(ALPHABET.length())
            ));
        }

        return token.toString();
    }

    private String getUniqueShareToken() {
        var token = "";
        do {
            token = generateShareToken();
        } while (this.existsShareLinkByShareToken(token));
        return token;
    }

}
