package com.uspn.thesis.committee.dto;
import java.time.LocalDate;

public record CommitteeMeetingResponseDto(
        Long id,
        Long committeeId,
        LocalDate meetingDate,
        String remarks,
        String decision,
        String reportPath
) {}