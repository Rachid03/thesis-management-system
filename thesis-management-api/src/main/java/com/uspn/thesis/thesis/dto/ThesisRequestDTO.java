package com.uspn.thesis.thesis.dto;

import com.uspn.thesis.thesis.entity.ThesisStatus;
import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class ThesisRequestDTO {

    private String title;

    private LocalDate startDate;

    private LocalDate expectedDefenseDate;

    private ThesisStatus status;
    
    private Long studentId;

    private Long supervisorId;

}