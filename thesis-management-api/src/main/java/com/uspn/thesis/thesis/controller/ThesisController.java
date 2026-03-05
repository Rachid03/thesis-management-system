package com.uspn.thesis.thesis.controller;

import com.uspn.thesis.thesis.dto.ThesisRequestDTO;
import com.uspn.thesis.thesis.dto.ThesisResponseDTO;
import com.uspn.thesis.thesis.service.ThesisService;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/theses")
@RequiredArgsConstructor
public class ThesisController {

    private final ThesisService thesisService;

    @PostMapping
    public ResponseEntity<ThesisResponseDTO> createThesis(
            @RequestBody ThesisRequestDTO request) {

        return ResponseEntity.ok(thesisService.createThesis(request));
    }

        @PutMapping("/{id}")
    public ResponseEntity<ThesisResponseDTO> updateThesis(
            @PathVariable Long id,
            @RequestBody ThesisRequestDTO request) {
        return ResponseEntity.ok(thesisService.updateThesis(id, request));
    }

    @GetMapping
    public ResponseEntity<List<ThesisResponseDTO>> getAllTheses() {

        return ResponseEntity.ok(thesisService.getAllTheses());
    }

    @GetMapping("/{id}")
    public ResponseEntity<ThesisResponseDTO> getThesisById(@PathVariable Long id) {

        return ResponseEntity.ok(thesisService.getThesisById(id));
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteThesis(@PathVariable Long id) {

        thesisService.deleteThesis(id);

        return ResponseEntity.noContent().build();
    }

}