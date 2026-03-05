package com.uspn.thesis.committee.dto;

import com.uspn.thesis.committee.entity.CommitteeRole;

public record CommitteeMemberResponseDto(
        Long id,
        Long committeeId,
        Long userId,
        Integer year,
        CommitteeRole role
) {}