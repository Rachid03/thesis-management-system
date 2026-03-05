package com.uspn.thesis.committee.service;
import com.uspn.thesis.committee.dto.CommitteeDto;
import com.uspn.thesis.committee.entity.Committee;
import com.uspn.thesis.committee.repository.CommitteeRepository;
import com.uspn.thesis.thesis.entity.Thesis;
import com.uspn.thesis.thesis.repository.ThesisRepository;
import jakarta.persistence.EntityNotFoundException;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

@Service
@RequiredArgsConstructor
public class CommitteeServiceImpl implements CommitteeService {

    private final CommitteeRepository committeeRepository;
    private final ThesisRepository thesisRepository;

    @Override
    public Committee createCommittee(Long thesisId) {
        Thesis thesis = thesisRepository.findById(thesisId)
                .orElseThrow(() -> new EntityNotFoundException("Thesis not found"));

        committeeRepository.findByThesisId(thesisId)
                .ifPresent(c -> { throw new RuntimeException("Committee already exists for this thesis"); });

        Committee committee = Committee.builder()
                .thesis(thesis)
                .createdDate(LocalDate.now())
                .build();

        return committeeRepository.save(committee);
    }

    @Override
    public Committee getCommitteeById(Long id) {
        return committeeRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Committee not found"));
    }

    @Override
    public Committee getCommitteeByThesisId(Long thesisId) {
        return committeeRepository.findByThesisId(thesisId)
                .orElseThrow(() -> new EntityNotFoundException("Committee not found for thesis"));
    }

    @Override
    public List<Committee> getAllCommittees() {
        return committeeRepository.findAll();
    }

    @Override
    public Committee updateCommitteeCreatedDate(Long id, LocalDate createdDate) {
        Committee committee = getCommitteeById(id);

        if (createdDate != null) {
            committee.setCreatedDate(createdDate);
        }

        return committeeRepository.save(committee);
    }

    @Override
    public void deleteCommittee(Long id) {
        Committee committee = getCommitteeById(id);
        committeeRepository.delete(committee);
    }
   @Transactional(readOnly = true)
   @Override
    public Optional<CommitteeDto> findByThesisId(Long thesisId) {

        Optional<Committee> committeeOpt =
                committeeRepository.findByThesisId(thesisId);

        if (committeeOpt.isEmpty()) {
            return Optional.empty();
        }

        Committee committee = committeeOpt.get();

        int memberCount = 0;
        int meetingCount = 0;

        if (committee.getMembers() != null) {
            memberCount = committee.getMembers().size();
        }

        if (committee.getMeetings() != null) {
            meetingCount = committee.getMeetings().size();
        }

        CommitteeDto dto = CommitteeDto.builder()
                .id(committee.getId())
                .thesisId(committee.getThesis().getId())
                .createdDate(committee.getCreatedDate())
                .memberCount(memberCount)
                .meetingCount(meetingCount)
                .build();

        return Optional.of(dto);
    }
}