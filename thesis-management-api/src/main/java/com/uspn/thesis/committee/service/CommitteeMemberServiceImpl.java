package com.uspn.thesis.committee.service;

import com.uspn.thesis.committee.dto.CommitteeMemberResponseDto;
import com.uspn.thesis.committee.entity.Committee;
import com.uspn.thesis.committee.entity.CommitteeMember;
import com.uspn.thesis.committee.entity.CommitteeRole;
import com.uspn.thesis.committee.repository.CommitteeMemberRepository;
import com.uspn.thesis.committee.repository.CommitteeRepository;
import com.uspn.thesis.user.entity.User;
import com.uspn.thesis.user.repository.UserRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.util.ArrayList;
import java.util.List;

@Service
@RequiredArgsConstructor
public class CommitteeMemberServiceImpl implements CommitteeMemberService {

    private final CommitteeRepository committeeRepository;
    private final CommitteeMemberRepository committeeMemberRepository;
    private final UserRepository userRepository;

    @Override
    public CommitteeMember addMember(Long committeeId, Long userId, Integer year, CommitteeRole role) {

        Committee committee = committeeRepository.findById(committeeId)
                .orElseThrow(() -> new EntityNotFoundException("Committee not found"));

        User user = userRepository.findById(userId)
                .orElseThrow(() -> new EntityNotFoundException("User not found"));

        committeeMemberRepository.findByCommitteeIdAndUserIdAndYear(committeeId, userId, year)
                .ifPresent(m -> { throw new RuntimeException("Member already exists for this year"); });

        CommitteeMember member = CommitteeMember.builder()
                .committee(committee)
                .user(user)
                .year(year)
                .role(role)
                .build();

        return committeeMemberRepository.save(member);
    }

    @Override
    public List<CommitteeMember> getMembers(Long committeeId) {
        return committeeMemberRepository.findByCommitteeId(committeeId);
    }

    @Override
    public List<CommitteeMember> getMembersByYear(Long committeeId, Integer year) {
        return committeeMemberRepository.findByCommitteeIdAndYear(committeeId, year);
    }

    @Override
    public CommitteeMember updateMember(Long memberId, Integer year, CommitteeRole role) {

        CommitteeMember member = committeeMemberRepository.findById(memberId)
                .orElseThrow(() -> new EntityNotFoundException("Committee member not found"));

        if (year != null) member.setYear(year);
        if (role != null) member.setRole(role);

        return committeeMemberRepository.save(member);
    }

    @Override
    public void deleteMember(Long memberId) {

        CommitteeMember member = committeeMemberRepository.findById(memberId)
                .orElseThrow(() -> new EntityNotFoundException("Committee member not found"));

        committeeMemberRepository.delete(member);
    }


  @Override
public List<CommitteeMemberResponseDto> listMembers(Long committeeId, Integer year) {

    List<CommitteeMember> members;

    if (year != null) {

        members = committeeMemberRepository
            .findByCommitteeIdAndYearOrderByRoleAsc(committeeId, year);

    } else {

        members = committeeMemberRepository
            .findByCommitteeIdOrderByYearDescRoleAsc(committeeId);

    }

    List<CommitteeMemberResponseDto> result = new ArrayList<>();

    for (CommitteeMember member : members) {

        CommitteeMemberResponseDto dto =
            new CommitteeMemberResponseDto(

                member.getId(),
                member.getCommittee().getId(),
                member.getUser().getId(),
                member.getYear(),
                member.getRole()

            );

        result.add(dto);

    }

    return result;

}












}
