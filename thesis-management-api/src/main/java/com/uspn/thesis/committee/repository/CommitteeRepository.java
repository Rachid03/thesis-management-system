package com.uspn.thesis.committee.repository;

import org.springframework.data.jpa.repository.JpaRepository;

import com.uspn.thesis.committee.entity.Committee;

import java.util.Optional;

public interface CommitteeRepository extends JpaRepository<Committee, Long> {

    Optional<Committee
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    
    > findByThesisId(Long thesisId);
}