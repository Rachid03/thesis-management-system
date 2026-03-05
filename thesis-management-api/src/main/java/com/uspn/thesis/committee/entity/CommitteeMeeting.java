package com.uspn.thesis.committee.entity;

import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;
@Entity
@Table(name = "committee_meetings")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CommitteeMeeting {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Committee concerné
     */
    @ManyToOne(optional = false)
    @JoinColumn(name = "committee_id", nullable = false)
    private Committee committee;

    /**
     * Date de la réunion
     */
    @Column(nullable = false)
    private LocalDate meetingDate;

    /**
     * Remarques du comité
     */
    @Column(length = 2000)
    private String remarks;

    /**
     * Décision du comité
     */
    @Column(length = 2000)
    private String decision;

    @Column(columnDefinition = "TEXT")
    private String reportContent;

    @OneToMany(mappedBy = "meeting", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<MeetingAttendance> attendances;

}