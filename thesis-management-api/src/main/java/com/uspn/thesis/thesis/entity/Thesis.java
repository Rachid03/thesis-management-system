package com.uspn.thesis.thesis.entity;

import com.uspn.thesis.committee.entity.Committee;
import com.uspn.thesis.user.entity.User;
import jakarta.persistence.*;
import lombok.*;

import java.time.LocalDate;

@Entity
@Table(name = "theses")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Thesis {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    @Column(nullable = false)
    private String title;

    @Column(nullable = false)
    private LocalDate startDate;

    private LocalDate expectedDefenseDate;

    @Enumerated(EnumType.STRING)
    @Column(nullable = false)
    private ThesisStatus status;

    // Doctorant
    @ManyToOne(optional = false)
    @JoinColumn(name = "student_id")
    private User student;

    // Directeur de thèse
    @ManyToOne(optional = false)
    @JoinColumn(name = "supervisor_id")
    private User supervisor;
 

    @OneToOne(mappedBy = "thesis")
    private Committee committee;
}