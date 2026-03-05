package com.uspn.thesis.committee.dto;

import com.uspn.thesis.committee.entity.CommitteeRole;

public record CommitteeMemberUpdateDto(
        Integer year,
        CommitteeRole role
) {}
