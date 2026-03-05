package com.uspn.thesis.committee.repository;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.uspn.thesis.committee.entity.CommitteeMeeting;

import java.time.LocalDate;
import java.util.List;

public interface CommitteeMeetingRepository extends JpaRepository<CommitteeMeeting, Long> {

    List<CommitteeMeeting> findByCommitteeId(Long committeeId);
     @Query(value = """
        SELECT COUNT(*)
        FROM committee_meetings m
        WHERE m.meeting_date >= :start
          AND m.meeting_date < :end
    """, nativeQuery = true)
    long countInRange(@Param("start") LocalDate start,
                      @Param("end") LocalDate end);

    @Query(value = """
        SELECT m.id, m.committee_id, m.meeting_date
        FROM committee_meetings m
        WHERE m.meeting_date >= :fromDate
        ORDER BY m.meeting_date
        LIMIT :limit
    """, nativeQuery = true)
    List<Object[]> findUpcoming(@Param("fromDate") LocalDate fromDate,
                                @Param("limit") int limit);

}