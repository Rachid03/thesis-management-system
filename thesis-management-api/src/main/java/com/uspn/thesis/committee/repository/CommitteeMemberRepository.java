package com.uspn.thesis.committee.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.uspn.thesis.committee.entity.CommitteeMember;
import  java.util.Optional;

import java.util.List;

public interface CommitteeMemberRepository extends JpaRepository<CommitteeMember, Long> {

    List<CommitteeMember> findByCommitteeId(Long committeeId);

    List<CommitteeMember> findByCommitteeIdAndYear(Long committeeId, Integer year);
    Optional<CommitteeMember> findByCommitteeIdAndUserIdAndYear(Long committeeId, Long userId, Integer year);

    List<CommitteeMember> findByCommitteeIdAndYearOrderByRoleAsc(Long committeeId, Integer year);
    List<CommitteeMember> findByCommitteeIdOrderByYearDescRoleAsc(Long committeeId);

}