package com.uspn.thesis.committee.controller;

import com.uspn.thesis.committee.dto.CommitteeDto;
import com.uspn.thesis.committee.dto.CommitteeResponseDto;
import com.uspn.thesis.committee.dto.CommitteeUpdateDto;
import com.uspn.thesis.committee.entity.Committee;
import com.uspn.thesis.committee.service.CommitteeService;
import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Optional;
@RestController
@RequestMapping("/api/committees")
@RequiredArgsConstructor
public class CommitteeController {

    private final CommitteeService committeeService;

    // CREATE committee for a thesis
    @PostMapping("/thesis/{thesisId}")
    @ResponseStatus(HttpStatus.CREATED)
    public CommitteeResponseDto createForThesis(@PathVariable Long thesisId) {
        Committee committee = committeeService.createCommittee(thesisId);
        return toDto(committee);
    }

    // READ by committee id
    @GetMapping("/{id}")
    public CommitteeResponseDto getById(@PathVariable Long id) {
        return toDto(committeeService.getCommitteeById(id));
    }

    // READ by thesis id
    @GetMapping("/thesis/{thesisId}")
    public CommitteeResponseDto getByThesisId(@PathVariable Long thesisId) {
        return toDto(committeeService.getCommitteeByThesisId(thesisId));
    }

    // READ all
    @GetMapping
    public List<CommitteeResponseDto> getAll() {
        return committeeService.getAllCommittees().stream()
                .map(this::toDto)
                .toList();
    }

    // UPDATE (createdDate)
    @PutMapping("/{id}")
    public CommitteeResponseDto update(@PathVariable Long id,
                                       @RequestBody CommitteeUpdateDto dto) {

        Committee updated = committeeService.updateCommitteeCreatedDate(id, dto.createdDate());
        return toDto(updated);
    }

    // DELETE
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void delete(@PathVariable Long id) {
        committeeService.deleteCommittee(id);
    }

    private CommitteeResponseDto toDto(Committee c) {
        return new CommitteeResponseDto(
                c.getId(),
                c.getThesis().getId(),
                c.getCreatedDate()
        );
    }

    @GetMapping("/theses/{thesisId}")
    public ResponseEntity<CommitteeDto> getCommitteeByThesis(
            @PathVariable Long thesisId
    ) {

        Optional<CommitteeDto> committee =
                committeeService.findByThesisId(thesisId);

        return committee
                .map(ResponseEntity::ok)
                .orElse(ResponseEntity.notFound().build());
    }
}