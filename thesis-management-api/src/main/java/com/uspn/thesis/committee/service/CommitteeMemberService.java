package com.uspn.thesis.committee.service;


import com.uspn.thesis.committee.dto.CommitteeMemberResponseDto;
import com.uspn.thesis.committee.entity.CommitteeMember;
import com.uspn.thesis.committee.entity.CommitteeRole;

import java.util.List;

public interface CommitteeMemberService {

    CommitteeMember addMember(Long committeeId, Long userId, Integer year, CommitteeRole role);

    List<CommitteeMember> getMembers(Long committeeId);

    List<CommitteeMember> getMembersByYear(Long committeeId, Integer year);

    CommitteeMember updateMember(Long memberId, Integer year, CommitteeRole role);

    void deleteMember(Long memberId);
 List<CommitteeMemberResponseDto> listMembers(Long committeeId, Integer year);
}