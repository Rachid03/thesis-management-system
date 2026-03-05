package com.uspn.thesis.committee.entity;

import com.uspn.thesis.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

@Entity
@Table(name = "committee_members",
       uniqueConstraints = {
           @UniqueConstraint(
               name = "uk_committee_user_year",
               columnNames = {"committee_id", "user_id", "year"}
           )
       })
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CommitteeMember {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Committee auquel appartient ce membre
     */
    @ManyToOne(optional = false)
    @JoinColumn(name = "committee_id", nullable = false)
    private Committee committee;

    /**
     * User (professeur, rapporteur, etc.)
     */
    @ManyToOne(optional = false)
    @JoinColumn(name = "user_id", nullable = false)
    private User user;

    /**
     * Année académique
     * exemple: 2024, 2025, 2026
     */
    @Column(nullable = false)
    private Integer year;

    /**
     * Role dans le comité
     */
    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private CommitteeRole role;

}