import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import {
  CommitteeResponseDto,
  CommitteeMemberCreateDto,
  CommitteeMemberResponseDto,
  CommitteeMemberUpdateDto,
  CommitteeMeetingCreateDto,
  CommitteeMeetingResponseDto,
  CommitteeMeetingUpdateDto,
  MeetingAttendanceCreateDto,
  MeetingAttendanceResponseDto,
  MeetingAttendanceUpdateDto,
} from '../models/committee.models';
import { Observable } from 'rxjs';

@Injectable({ providedIn: 'root' })
export class CommitteeApiService {
  private readonly baseUrl = 'http://localhost:8080/api';

  constructor(private http: HttpClient) {}

  // ------- Committee -------
  createCommitteeForThesis(thesisId: number): Observable<CommitteeResponseDto> {
    return this.http.post<CommitteeResponseDto>(`${this.baseUrl}/committees/thesis/${thesisId}`, {});
  }

  getCommitteeByThesisId(thesisId: number): Observable<CommitteeResponseDto> {
    return this.http.get<CommitteeResponseDto>(`${this.baseUrl}/committees/thesis/${thesisId}`);
  }

  // ------- Members -------
  addMember(committeeId: number, dto: CommitteeMemberCreateDto): Observable<CommitteeMemberResponseDto> {
    return this.http.post<CommitteeMemberResponseDto>(`${this.baseUrl}/committees/${committeeId}/members`, dto);
  }

 listMembers(committeeId: number, year?: number) {

  const url = year
    ? `${this.baseUrl}/committees/${committeeId}/members?year=${year}`
    : `${this.baseUrl}/committees/${committeeId}/members`;

  return this.http.get<CommitteeMemberResponseDto[]>(url);

}

  updateMember(committeeId: number, memberId: number, dto: CommitteeMemberUpdateDto): Observable<CommitteeMemberResponseDto> {
    return this.http.put<CommitteeMemberResponseDto>(`${this.baseUrl}/committees/${committeeId}/members/${memberId}`, dto);
  }

  deleteMember(committeeId: number, memberId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/committees/${committeeId}/members/${memberId}`);
  }

  // ------- Meetings -------
  createMeeting(committeeId: number, dto: CommitteeMeetingCreateDto): Observable<CommitteeMeetingResponseDto> {
    return this.http.post<CommitteeMeetingResponseDto>(`${this.baseUrl}/committees/${committeeId}/meetings`, dto);
  }

  listMeetings(committeeId: number): Observable<CommitteeMeetingResponseDto[]> {
    return this.http.get<CommitteeMeetingResponseDto[]>(`${this.baseUrl}/committees/${committeeId}/meetings`);
  }

  updateMeeting(committeeId: number, meetingId: number, dto: CommitteeMeetingUpdateDto): Observable<CommitteeMeetingResponseDto> {
    return this.http.put<CommitteeMeetingResponseDto>(`${this.baseUrl}/committees/${committeeId}/meetings/${meetingId}`, dto);
  }

  deleteMeeting(committeeId: number, meetingId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/committees/${committeeId}/meetings/${meetingId}`);
  }

  // ------- Attendance -------
  markAttendance(meetingId: number, dto: MeetingAttendanceCreateDto): Observable<MeetingAttendanceResponseDto> {
    return this.http.post<MeetingAttendanceResponseDto>(`${this.baseUrl}/meetings/${meetingId}/attendances`, dto);
  }

  listAttendances(meetingId: number): Observable<MeetingAttendanceResponseDto[]> {
    return this.http.get<MeetingAttendanceResponseDto[]>(`${this.baseUrl}/meetings/${meetingId}/attendances`);
  }

  updateAttendance(meetingId: number, attendanceId: number, dto: MeetingAttendanceUpdateDto): Observable<MeetingAttendanceResponseDto> {
    return this.http.put<MeetingAttendanceResponseDto>(`${this.baseUrl}/meetings/${meetingId}/attendances/${attendanceId}`, dto);
  }

  deleteAttendance(meetingId: number, attendanceId: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/meetings/${meetingId}/attendances/${attendanceId}`);
  }

  getCommitteeByThesis(thesisId: number) {

  return this.http.get<CommitteeResponseDto>(
    `${this.baseUrl}/committees/theses/${thesisId}`
  );

}

generateReportPdf(data: any) {

  return this.http.post(
    "http://localhost:8080/api/reports/pdf",
    data,
    { responseType: 'blob' }
  );

}

}