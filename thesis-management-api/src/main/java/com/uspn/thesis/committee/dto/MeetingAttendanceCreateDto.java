package com.uspn.thesis.committee.dto;

public record MeetingAttendanceCreateDto(
        Long userId,
        Boolean present
) {}
