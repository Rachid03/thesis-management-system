package com.uspn.thesis.committee.dto;

import java.time.LocalDate;

public record CommitteeResponseDto(
        Long id,
        Long thesisId,
        LocalDate createdDate
) {}