package com.uspn.thesis.dashboard.service;

import com.uspn.thesis.committee.repository.CommitteeMeetingRepository;
import com.uspn.thesis.dashboard.dto.DashboardTotalsDto;
import com.uspn.thesis.dashboard.dto.MeetingsThisMonthDto;
import com.uspn.thesis.dashboard.dto.UpcomingMeetingDto;
import com.uspn.thesis.dashboard.dto.YearCountDto;
import com.uspn.thesis.thesis.entity.ThesisStatus;
import com.uspn.thesis.thesis.repository.ThesisRepository;
import org.springframework.stereotype.Service;

import java.time.LocalDate;
import java.time.YearMonth;
import java.util.List;

@Service
public class DashboardService {

    private final ThesisRepository thesisRepository;
    private final CommitteeMeetingRepository meetingRepository;

    private static final ThesisStatus DEFENDED_STATUS = ThesisStatus.DEFENDED;

    public DashboardService(ThesisRepository thesisRepository,
                            CommitteeMeetingRepository meetingRepository) {
        this.thesisRepository = thesisRepository;
        this.meetingRepository = meetingRepository;
    }

    public DashboardTotalsDto totals() {

        long totalTheses = thesisRepository.count();
        long defendedTheses = thesisRepository.countByStatus(DEFENDED_STATUS);

        YearMonth ym = YearMonth.now();
        LocalDate start = ym.atDay(1);
        LocalDate end = ym.plusMonths(1).atDay(1);

        long meetingsThisMonth = meetingRepository.countInRange(start, end);

        return new DashboardTotalsDto(totalTheses, defendedTheses, meetingsThisMonth);
    }

    public List<YearCountDto> thesesTotalByYear() {
        return thesisRepository.countTotalByStartYear()
                .stream()
                .map(r -> new YearCountDto(
                        ((Number) r[0]).intValue(),
                        ((Number) r[1]).longValue()
                ))
                .toList();
    }

    public List<YearCountDto> defendedByYear() {
        return thesisRepository.countDefendedByYear(DEFENDED_STATUS)
                .stream()
                .map(r -> new YearCountDto(
                        ((Number) r[0]).intValue(),
                        ((Number) r[1]).longValue()
                ))
                .toList();
    }

    public MeetingsThisMonthDto meetingsThisMonthWithUpcoming(int upcomingLimit) {

        YearMonth ym = YearMonth.now();
        LocalDate start = ym.atDay(1);
        LocalDate end = ym.plusMonths(1).atDay(1);

        long count = meetingRepository.countInRange(start, end);

        List<UpcomingMeetingDto> upcoming = meetingRepository.findUpcoming(LocalDate.now(), upcomingLimit)
                .stream()
                .map(r -> new UpcomingMeetingDto(
                        ((Number) r[0]).longValue(),
                        ((Number) r[1]).longValue(),
                        r[2] != null ? ((java.sql.Date) r[2]).toLocalDate() : null
                ))
                .toList();

        return new MeetingsThisMonthDto(ym.getYear(), ym.getMonthValue(), count, upcoming);
    }
}