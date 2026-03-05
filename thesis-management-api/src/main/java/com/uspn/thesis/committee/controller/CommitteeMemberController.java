package com.uspn.thesis.committee.controller;

import com.uspn.thesis.committee.dto.CommitteeMemberCreateDto;
import com.uspn.thesis.committee.dto.CommitteeMemberResponseDto;
import com.uspn.thesis.committee.dto.CommitteeMemberUpdateDto;
import com.uspn.thesis.committee.entity.CommitteeMember;
import com.uspn.thesis.committee.service.CommitteeMemberService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/committees/{committeeId}/members")
@RequiredArgsConstructor
public class CommitteeMemberController {

    private final CommitteeMemberService committeeMemberService;

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CommitteeMemberResponseDto add(@PathVariable Long committeeId,
                                          @RequestBody CommitteeMemberCreateDto dto) {
        CommitteeMember saved = committeeMemberService.addMember(
                committeeId, dto.userId(), dto.year(), dto.role()
        );
        return toDto(saved);
    }

   
    @PutMapping("/{memberId}")
    public CommitteeMemberResponseDto update(@PathVariable Long committeeId,
                                             @PathVariable Long memberId,
                                             @RequestBody CommitteeMemberUpdateDto dto) {
        // committeeId utilisé pour l’URL (cohérence REST), update via memberId
        CommitteeMember updated = committeeMemberService.updateMember(memberId, dto.year(), dto.role());
        return toDto(updated);
    }

    @DeleteMapping("/{memberId}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long committeeId,
                       @PathVariable Long memberId) {
        committeeMemberService.deleteMember(memberId);
    }

    private CommitteeMemberResponseDto toDto(CommitteeMember m) {
        return new CommitteeMemberResponseDto(
                m.getId(),
                m.getCommittee().getId(),
                m.getUser().getId(),
                m.getYear(),
                m.getRole()
        );
    }

 @GetMapping
    public List<CommitteeMemberResponseDto> listMembers(
        @PathVariable Long committeeId,
        @RequestParam(required = false) Integer year
    ) {

        return committeeMemberService.listMembers(committeeId, year);

    }
}
