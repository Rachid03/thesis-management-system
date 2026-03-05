package com.uspn.thesis.committee.entity;

import com.uspn.thesis.thesis.entity.Thesis;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;
import java.util.List;
@Entity
@Table(name = "committees")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Committee {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    /**
     * Chaque comité est associé à UNE thèse
     */
    @OneToOne(optional = false)
    @JoinColumn(name = "thesis_id", nullable = false, unique = true)
    private Thesis thesis;

    /**
     * Date de création du comité
     */
    @Column(nullable = false)
    private LocalDate createdDate;

    @OneToMany(mappedBy = "committee", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CommitteeMember> members;

    @OneToMany(mappedBy = "committee", cascade = CascadeType.ALL, orphanRemoval = true)
    private List<CommitteeMeeting> meetings;
}