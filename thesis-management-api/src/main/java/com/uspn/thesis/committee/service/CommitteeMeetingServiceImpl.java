package com.uspn.thesis.committee.service;

import com.uspn.thesis.committee.entity.Committee;
import com.uspn.thesis.committee.entity.CommitteeMeeting;
import com.uspn.thesis.committee.repository.CommitteeMeetingRepository;
import com.uspn.thesis.committee.repository.CommitteeRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CommitteeMeetingServiceImpl implements CommitteeMeetingService {

    private final CommitteeRepository committeeRepository;
    private final CommitteeMeetingRepository meetingRepository;

    @Override
    public CommitteeMeeting createMeeting(Long committeeId,
                                          LocalDate meetingDate,
                                          String remarks,
                                          String decision,
                                          String reportPath) {

        Committee committee = committeeRepository.findById(committeeId)
                .orElseThrow(() -> new EntityNotFoundException("Committee not found"));

        CommitteeMeeting meeting = CommitteeMeeting.builder()
                .committee(committee)
                .meetingDate(meetingDate)
                .remarks(remarks)
                .decision(decision)
                .reportContent(reportPath)
                .build();

        return meetingRepository.save(meeting);
    }

    @Override
    public List<CommitteeMeeting> getMeetings(Long committeeId) {
        return meetingRepository.findByCommitteeId(committeeId);
    }

    @Override
    public CommitteeMeeting getMeeting(Long meetingId) {
        return meetingRepository.findById(meetingId)
                .orElseThrow(() -> new EntityNotFoundException("Meeting not found"));
    }

    @Override
    public CommitteeMeeting updateMeeting(Long meetingId,
                                          LocalDate meetingDate,
                                          String remarks,
                                          String decision,
                                          String reportPath) {

        CommitteeMeeting meeting = getMeeting(meetingId);

        if (meetingDate != null) meeting.setMeetingDate(meetingDate);
        if (remarks != null) meeting.setRemarks(remarks);
        if (decision != null) meeting.setDecision(decision);
        if (reportPath != null) meeting.setReportContent(reportPath);

        return meetingRepository.save(meeting);
    }

    @Override
    public void deleteMeeting(Long meetingId) {

        CommitteeMeeting meeting = getMeeting(meetingId);

        meetingRepository.delete(meeting);
    }
}