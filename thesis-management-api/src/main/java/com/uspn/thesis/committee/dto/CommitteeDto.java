package com.uspn.thesis.committee.dto;

import lombok.*;

import java.time.LocalDate;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class CommitteeDto {

    private Long id;

    private Long thesisId;

    private LocalDate createdDate;

    private int memberCount;

    private int meetingCount;

}