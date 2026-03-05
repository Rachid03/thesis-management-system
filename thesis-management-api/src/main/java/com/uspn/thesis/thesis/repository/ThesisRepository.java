package com.uspn.thesis.thesis.repository;

import com.uspn.thesis.thesis.entity.Thesis;
import com.uspn.thesis.thesis.entity.ThesisStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface ThesisRepository extends JpaRepository<Thesis, Long> {

    List<Thesis> findByStatus(ThesisStatus status);

    List<Thesis> findByStudentId(Long studentId);

    List<Thesis> findBySupervisorId(Long supervisorId);
 long countByStatus(ThesisStatus status);

    @Query("""
        SELECT YEAR(t.startDate), COUNT(t)
        FROM Thesis t
        GROUP BY YEAR(t.startDate)
        ORDER BY YEAR(t.startDate)
    """)
    List<Object[]> countTotalByStartYear();

    @Query("""
        SELECT YEAR(t.expectedDefenseDate), COUNT(t)
        FROM Thesis t
        WHERE t.status = :status
          AND t.expectedDefenseDate IS NOT NULL
        GROUP BY YEAR(t.expectedDefenseDate)
        ORDER BY YEAR(t.expectedDefenseDate)
    """)
    List<Object[]> countDefendedByYear(@Param("status") ThesisStatus status);

}