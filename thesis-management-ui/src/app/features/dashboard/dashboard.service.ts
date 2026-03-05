import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

export interface DashboardTotals {
  totalTheses: number;
  defendedTheses: number;
  meetingsThisMonth: number;
}

export interface YearCount {
  year: number;
  count: number;
}

export interface MeetingsThisMonth {
  year: number;
  month: number;
  count: number;
  upcoming: {
    meetingId: number;
    committeeId: number;
    meetingDate: string;
  }[];
}

@Injectable({
  providedIn: 'root'
})
export class DashboardService {

  private api = 'http://localhost:8080/api/dashboard';

  constructor(private http: HttpClient) {}

  getTotals(): Observable<DashboardTotals> {
    return this.http.get<DashboardTotals>(`${this.api}/totals`);
  }

  getThesesByYear(): Observable<YearCount[]> {
    return this.http.get<YearCount[]>(`${this.api}/theses/by-year`);
  }

  getDefendedByYear(): Observable<YearCount[]> {
    return this.http.get<YearCount[]>(`${this.api}/theses/defended/by-year`);
  }

  getMeetingsThisMonth(): Observable<MeetingsThisMonth> {
    return this.http.get<MeetingsThisMonth>(`${this.api}/meetings/this-month`);
  }
}