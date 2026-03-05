package com.uspn.thesis.committee.controller;

import com.uspn.thesis.committee.dto.*;
import com.uspn.thesis.committee.entity.CommitteeMeeting;
import com.uspn.thesis.committee.service.CommitteeMeetingService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/committees/{committeeId}/meetings")
@RequiredArgsConstructor
public class CommitteeMeetingController {

    private final CommitteeMeetingService meetingService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CommitteeMeetingResponseDto create(
            @PathVariable Long committeeId,
            @RequestBody CommitteeMeetingCreateDto dto) {

        CommitteeMeeting meeting = meetingService.createMeeting(
                committeeId,
                dto.meetingDate(),
                dto.remarks(),
                dto.decision(),
                dto.reportPath()
        );

        return toDto(meeting);
    }

    @GetMapping
    public List<CommitteeMeetingResponseDto> list(
            @PathVariable Long committeeId) {

        return meetingService.getMeetings(committeeId)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @PutMapping("/{meetingId}")
    public CommitteeMeetingResponseDto update(
            @PathVariable Long committeeId,
            @PathVariable Long meetingId,
            @RequestBody CommitteeMeetingUpdateDto dto) {

        CommitteeMeeting meeting = meetingService.updateMeeting(
                meetingId,
                dto.meetingDate(),
                dto.remarks(),
                dto.decision(),
                dto.reportPath()
        );

        return toDto(meeting);
    }

    @DeleteMapping("/{meetingId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(
            @PathVariable Long committeeId,
            @PathVariable Long meetingId) {

        meetingService.deleteMeeting(meetingId);
    }

    private CommitteeMeetingResponseDto toDto(CommitteeMeeting m) {

        return new CommitteeMeetingResponseDto(
                m.getId(),
                m.getCommittee().getId(),
                m.getMeetingDate(),
                m.getRemarks(),
                m.getDecision(),
                m.getReportContent()
        );
    }
}