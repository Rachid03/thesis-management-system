package com.uspn.thesis.committee.service;

import com.uspn.thesis.committee.entity.MeetingAttendance;

import java.util.List;

public interface MeetingAttendanceService {

    MeetingAttendance markAttendance(Long meetingId, Long userId, Boolean present);

    List<MeetingAttendance> getAttendances(Long meetingId);

    MeetingAttendance updateAttendance(Long attendanceId, Boolean present);

    void deleteAttendance(Long attendanceId);
}