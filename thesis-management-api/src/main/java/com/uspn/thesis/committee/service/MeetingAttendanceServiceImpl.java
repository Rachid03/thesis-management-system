package com.uspn.thesis.committee.service;

import com.uspn.thesis.committee.entity.CommitteeMeeting;
import com.uspn.thesis.committee.entity.MeetingAttendance;
import com.uspn.thesis.committee.repository.CommitteeMeetingRepository;
import com.uspn.thesis.committee.repository.MeetingAttendanceRepository;
import com.uspn.thesis.user.entity.User;
import com.uspn.thesis.user.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
@RequiredArgsConstructor
public class MeetingAttendanceServiceImpl implements MeetingAttendanceService {

    private final MeetingAttendanceRepository attendanceRepository;
    private final CommitteeMeetingRepository meetingRepository;
    private final UserRepository userRepository;

    @Override
    public MeetingAttendance markAttendance(Long meetingId, Long userId, Boolean present) {

        CommitteeMeeting meeting = meetingRepository.findById(meetingId)
                .orElseThrow(() -> new EntityNotFoundException("Meeting not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));

        MeetingAttendance attendance = MeetingAttendance.builder()
                .meeting(meeting)
                .user(user)
                .present(present)
                .build();

        return attendanceRepository.save(attendance);
    }

    @Override
    public List<MeetingAttendance> getAttendances(Long meetingId) {

        return attendanceRepository.findByMeetingId(meetingId);
    }

    @Override
    public MeetingAttendance updateAttendance(Long attendanceId, Boolean present) {

        MeetingAttendance attendance = attendanceRepository.findById(attendanceId)
                .orElseThrow(() -> new EntityNotFoundException("Attendance not found"));

        attendance.setPresent(present);

        return attendanceRepository.save(attendance);
    }

    @Override
    public void deleteAttendance(Long attendanceId) {

        MeetingAttendance attendance = attendanceRepository.findById(attendanceId)
                .orElseThrow(() -> new EntityNotFoundException("Attendance not found"));

        attendanceRepository.delete(attendance);
    }
}