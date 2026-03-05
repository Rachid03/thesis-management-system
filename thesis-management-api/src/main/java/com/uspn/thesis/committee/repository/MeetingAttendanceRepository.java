package com.uspn.thesis.committee.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.uspn.thesis.committee.entity.MeetingAttendance;

import java.util.List;

public interface MeetingAttendanceRepository extends JpaRepository<MeetingAttendance, Long> {

    List<MeetingAttendance> findByMeetingId(Long meetingId);

}