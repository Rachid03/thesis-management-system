package com.uspn.thesis.committee.controller;

import com.uspn.thesis.committee.dto.*;
import com.uspn.thesis.committee.entity.MeetingAttendance;
import com.uspn.thesis.committee.service.MeetingAttendanceService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/meetings/{meetingId}/attendances")
@RequiredArgsConstructor
public class MeetingAttendanceController {

    private final MeetingAttendanceService attendanceService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public MeetingAttendanceResponseDto markAttendance(
            @PathVariable Long meetingId,
            @RequestBody MeetingAttendanceCreateDto dto) {

        MeetingAttendance attendance =
                attendanceService.markAttendance(
                        meetingId,
                        dto.userId(),
                        dto.present()
                );

        return toDto(attendance);
    }

    @GetMapping
    public List<MeetingAttendanceResponseDto> getAttendances(
            @PathVariable Long meetingId) {

        return attendanceService.getAttendances(meetingId)
                .stream()
                .map(this::toDto)
                .toList();
    }

    @PutMapping("/{attendanceId}")
    public MeetingAttendanceResponseDto updateAttendance(
            @PathVariable Long meetingId,
            @PathVariable Long attendanceId,
            @RequestBody MeetingAttendanceUpdateDto dto) {

        MeetingAttendance attendance =
                attendanceService.updateAttendance(
                        attendanceId,
                        dto.present()
                );

        return toDto(attendance);
    }

    @DeleteMapping("/{attendanceId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void deleteAttendance(
            @PathVariable Long meetingId,
            @PathVariable Long attendanceId) {

        attendanceService.deleteAttendance(attendanceId);
    }

    private MeetingAttendanceResponseDto toDto(MeetingAttendance a) {

        return new MeetingAttendanceResponseDto(
                a.getId(),
                a.getMeeting().getId(),
                a.getUser().getId(),
                a.getPresent()
        );
    }
}