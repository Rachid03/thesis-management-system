package com.uspn.thesis.dashboard.dto;

public record DashboardTotalsDto(
        long totalTheses,
        long defendedTheses,
        long meetingsThisMonth
) {}
