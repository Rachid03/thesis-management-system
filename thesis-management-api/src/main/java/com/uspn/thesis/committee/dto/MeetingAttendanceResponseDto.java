package com.uspn.thesis.committee.dto;

public record MeetingAttendanceResponseDto(
        Long id,
        Long meetingId,
        Long userId,
        Boolean present
) {}