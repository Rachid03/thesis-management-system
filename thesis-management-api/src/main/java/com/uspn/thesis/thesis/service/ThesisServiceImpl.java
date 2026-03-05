package com.uspn.thesis.thesis.service;

import com.uspn.thesis.thesis.dto.ThesisRequestDTO;
import com.uspn.thesis.thesis.dto.ThesisResponseDTO;
import com.uspn.thesis.thesis.entity.Thesis;
import com.uspn.thesis.thesis.repository.ThesisRepository;
import com.uspn.thesis.user.entity.Role;
import com.uspn.thesis.user.entity.User;
import com.uspn.thesis.user.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.util.List;

@Service
@RequiredArgsConstructor
public class ThesisServiceImpl implements ThesisService {

    private final ThesisRepository thesisRepository;
    private final UserRepository userRepository;

    @Override
    public ThesisResponseDTO createThesis(ThesisRequestDTO request) {

        // récupérer student
        User student = userRepository.findById(request.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        // validation rôle student
        if (student.getRole() != Role.DOCTORANT) {
            throw new RuntimeException("User is not a DOCTORANT");
        }

        // récupérer supervisor
        User supervisor = userRepository.findById(request.getSupervisorId())
                .orElseThrow(() -> new RuntimeException("Supervisor not found"));

        // validation rôle supervisor
        if (supervisor.getRole() != Role.SUPERVISOR) {
            throw new RuntimeException("User is not a SUPERVISOR");
        }

        // créer thesis
        Thesis thesis = Thesis.builder()
                .title(request.getTitle())
                .startDate(request.getStartDate())
                .expectedDefenseDate(request.getExpectedDefenseDate())
                .status(request.getStatus())
                .student(student)
                .supervisor(supervisor)
                .build();

        Thesis savedThesis = thesisRepository.save(thesis);

        return mapToResponse(savedThesis);
    }

    @Override
    public ThesisResponseDTO getThesisById(Long id) {

        Thesis thesis = thesisRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Thesis not found"));

        return mapToResponse(thesis);
    }

    @Override
    public List<ThesisResponseDTO> getAllTheses() {

        return thesisRepository.findAll()
                .stream()
                .map(this::mapToResponse)
                .toList();
    }



    @Override
    public ThesisResponseDTO updateThesis(Long id, ThesisRequestDTO request) {

        Thesis thesis = thesisRepository.findById(id)
                .orElseThrow(() -> new RuntimeException("Thesis not found"));

        User student = userRepository.findById(request.getStudentId())
                .orElseThrow(() -> new RuntimeException("Student not found"));

        if (student.getRole() != Role.DOCTORANT) {
            throw new RuntimeException("User is not a DOCTORANT");
        }

        User supervisor = userRepository.findById(request.getSupervisorId())
                .orElseThrow(() -> new RuntimeException("Supervisor not found"));

        if (supervisor.getRole() != Role.SUPERVISOR) {
            throw new RuntimeException("User is not a SUPERVISOR");
        }

        thesis.setTitle(request.getTitle());
        thesis.setStartDate(request.getStartDate());
        thesis.setExpectedDefenseDate(request.getExpectedDefenseDate());
        thesis.setStatus(request.getStatus());

        thesis.setStudent(student);
        thesis.setSupervisor(supervisor);

        Thesis updatedThesis = thesisRepository.save(thesis);

        return mapToResponse(updatedThesis);
    }

    
    @Override
    public void deleteThesis(Long id) {

        thesisRepository.deleteById(id);
    }

    private ThesisResponseDTO mapToResponse(Thesis thesis) {

        return ThesisResponseDTO.builder()
                .id(thesis.getId())
                .title(thesis.getTitle())
                .startDate(thesis.getStartDate())
                .expectedDefenseDate(thesis.getExpectedDefenseDate())
                .status(thesis.getStatus())
                .currentYear(calculateCurrentYear(thesis.getStartDate()))
                .studentId(thesis.getStudent().getId())
                .studentName(
                        thesis.getStudent().getFirstName() + " " +
                        thesis.getStudent().getLastName()
                )
                .supervisorId(thesis.getSupervisor().getId())
                .supervisorName(
                        thesis.getSupervisor().getFirstName() + " " +
                        thesis.getSupervisor().getLastName()
                )
                .build();
    }



   private int calculateCurrentYear(LocalDate startDate) {

    if (startDate == null) {
        return 1;
    }

    LocalDate today = LocalDate.now();

    if (today.isBefore(startDate)) {
        return 1;
    }

    return java.time.Period
            .between(startDate, today)
            .getYears() + 1;
}



}