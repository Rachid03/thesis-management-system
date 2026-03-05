package com.uspn.thesis.committee.dto;

import com.uspn.thesis.committee.entity.CommitteeRole;

public record CommitteeMemberCreateDto(
        Long userId,
        Integer year,
        CommitteeRole role
) {}
