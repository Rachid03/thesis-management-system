package com.uspn.thesis.committee.entity;

import com.uspn.thesis.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "meeting_attendances",
       uniqueConstraints = {
           @UniqueConstraint(
               name = "uk_meeting_user",
               columnNames = {"meeting_id", "user_id"}
           )
       })
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class MeetingAttendance {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Réunion concernée
     */
    @ManyToOne(optional = false)
    @JoinColumn(name = "meeting_id", nullable = false)
    private CommitteeMeeting meeting;

    /**
     * Membre du comité
     */
    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /**
     * Présent ou absent
     */
    @Column(nullable = false)
    private Boolean present;

}