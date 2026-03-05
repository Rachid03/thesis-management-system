package com.uspn.thesis.dashboard.dto;

import java.util.List;



public record MeetingsThisMonthDto(
        int year,
        int month,
        long count,
        List<UpcomingMeetingDto> upcoming
) {}