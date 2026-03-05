package com.uspn.thesis.thesis.service;

import com.uspn.thesis.thesis.dto.ThesisRequestDTO;
import com.uspn.thesis.thesis.dto.ThesisResponseDTO;

import java.util.List;

public interface ThesisService {

    ThesisResponseDTO createThesis(ThesisRequestDTO request);
    
    ThesisResponseDTO updateThesis(Long id, ThesisRequestDTO request);
    ThesisResponseDTO getThesisById(Long id);

    List<ThesisResponseDTO> getAllTheses();

    void deleteThesis(Long id);
    



}