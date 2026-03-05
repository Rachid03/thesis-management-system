package com.uspn.thesis.committee.service;

import com.uspn.thesis.committee.entity.CommitteeMeeting;

import java.time.LocalDate;
import java.util.List;

public interface CommitteeMeetingService {

    CommitteeMeeting createMeeting(Long committeeId,
                                   LocalDate meetingDate,
                                   String remarks,
                                   String decision,
                                   String reportPath);

    List<CommitteeMeeting> getMeetings(Long committeeId);

    CommitteeMeeting getMeeting(Long meetingId);

    CommitteeMeeting updateMeeting(Long meetingId,
                                   LocalDate meetingDate,
                                   String remarks,
                                   String decision,
                                   String reportPath);

    void deleteMeeting(Long meetingId);
}