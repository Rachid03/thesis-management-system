package com.uspn.thesis.dashboard.controller;

import com.uspn.thesis.dashboard.dto.*;
import com.uspn.thesis.dashboard.service.DashboardService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/dashboard")
public class DashboardController {

    private final DashboardService dashboardService;

    public DashboardController(DashboardService dashboardService) {
        this.dashboardService = dashboardService;
    }

    @GetMapping("/totals")
    public DashboardTotalsDto totals() {
        return dashboardService.totals();
    }

    @GetMapping("/theses/by-year")
    public List<YearCountDto> thesesByYear() {
        return dashboardService.thesesTotalByYear();
    }

    @GetMapping("/theses/defended/by-year")
    public List<YearCountDto> defendedByYear() {
        return dashboardService.defendedByYear();
    }

    @GetMapping("/meetings/this-month")
    public MeetingsThisMonthDto meetingsThisMonth(
            @RequestParam(defaultValue = "8") int upcomingLimit
    ) {
        return dashboardService.meetingsThisMonthWithUpcoming(upcomingLimit);
    }
}