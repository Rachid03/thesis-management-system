export interface Thesis {

  id: number;

  title: string;

  startDate: string;

  expectedDefenseDate: string;

  status: ThesisStatus;

  currentYear: number;

  studentId: number;

  supervisorId: number;

  studentName?: string;

  supervisorName?: string;

}

export type ThesisStatus =
  | 'IN_PROGRESS'
  | 'DEFENDED'
  | 'ABANDONED'
  | 'PROPOSED'
  | 'ACCEPTED'
  | 'REJECTED';