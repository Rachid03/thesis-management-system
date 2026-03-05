package com.uspn.thesis.dashboard.dto;
import java.time.LocalDate;

public record UpcomingMeetingDto(
        Long id,
        Long committeeId,
        LocalDate meetingDate
) {}
