package com.uspn.thesis.committee.service;
import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

import com.uspn.thesis.committee.dto.CommitteeDto;
import com.uspn.thesis.committee.entity.Committee;
public interface CommitteeService {

    Committee createCommittee(Long thesisId);

    Committee getCommitteeById(Long id);

    Committee getCommitteeByThesisId(Long thesisId);

    List<Committee> getAllCommittees();

    Committee updateCommitteeCreatedDate(Long id, LocalDate createdDate);

    void deleteCommittee(Long id);
    Optional<CommitteeDto> findByThesisId(Long thesisId);
}