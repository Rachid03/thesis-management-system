package com.uspn.thesis.thesis.dto;

import com.uspn.thesis.thesis.entity.ThesisStatus;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ThesisResponseDTO {

    private Long id;

    private String title;

    private LocalDate startDate;

    private LocalDate expectedDefenseDate;

    private ThesisStatus status;

    private Integer currentYear;

    private Long studentId;

    private String studentName;

    private Long supervisorId;

    private String supervisorName;

}