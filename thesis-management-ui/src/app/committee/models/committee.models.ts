export interface CommitteeResponseDto {
  id: number;
  thesisId: number;
  createdDate: string;

  memberCount: number;
  meetingCount: number;
}

export type CommitteeRole = 'PRESIDENT' | 'MEMBER' | 'REPORTER';

export interface CommitteeMemberResponseDto {
  id: number;
  committeeId: number;
  userId: number;
  year: number;
  role: CommitteeRole;
}

export interface CommitteeMemberCreateDto {
  userId: number;
  year: number;
  role: CommitteeRole;
}

export interface CommitteeMemberUpdateDto {
  year?: number;
  role?: CommitteeRole;
}

export interface CommitteeMeetingResponseDto {
  id: number;
  committeeId: number;
  meetingDate: string; // "YYYY-MM-DD"
  remarks?: string | null;
  decision?: string | null;
  reportPath?: string | null;
}

export interface CommitteeMeetingCreateDto {
  meetingDate: string;
  remarks?: string | null;
  decision?: string | null;
  reportPath?: string | null;
}

export interface CommitteeMeetingUpdateDto {
  meetingDate?: string;
  remarks?: string | null;
  decision?: string | null;
  reportPath?: string | null;
}

export interface MeetingAttendanceResponseDto {
  id: number;
  meetingId: number;
  userId: number;
  present: boolean;
}

export interface MeetingAttendanceCreateDto {
  userId: number;
  present: boolean;
}

export interface MeetingAttendanceUpdateDto {
  present: boolean;
}