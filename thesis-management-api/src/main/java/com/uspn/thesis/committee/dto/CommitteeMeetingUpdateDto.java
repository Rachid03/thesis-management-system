package com.uspn.thesis.committee.dto;

import java.time.LocalDate;

public record CommitteeMeetingUpdateDto(
        LocalDate meetingDate,
        String remarks,
        String decision,
        String reportPath
) {}
