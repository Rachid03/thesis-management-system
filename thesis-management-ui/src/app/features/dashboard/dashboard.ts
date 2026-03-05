import { Component, OnInit, OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { NgxChartsModule } from '@swimlane/ngx-charts';
import { MatCardModule } from '@angular/material/card';
import { interval, Subscription } from 'rxjs';

import { DashboardService } from './dashboard.service';

type SingleSeries = { name: string; value: number };

@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule, NgxChartsModule, MatCardModule],
  templateUrl: './dashboard.html',
  styleUrls: ['./dashboard.css'],
})
export class Dashboard implements OnInit, OnDestroy {

  constructor(private dashboardService: DashboardService) {}

  /* -------------------- loading -------------------- */

  loading = true;

  /* -------------------- KPI -------------------- */

  totalTheses = 0;
  defendedTheses = 0;
  meetingsThisMonth = 0;

  /* -------------------- charts -------------------- */

  thesesByYear: SingleSeries[] = [];

  defendedVsOther: SingleSeries[] = [];

  statusDistribution: SingleSeries[] = [];

  /* -------------------- meetings -------------------- */

  upcomingMeetings: { date: string; thesisTitle: string; committeeId: number }[] = [];

  /* -------------------- charts options -------------------- */

  view: [number, number] = [650, 280];
  showLegend = true;
  showXAxis = true;
  showYAxis = true;
  gradient = true;
  animations = true;

  /* -------------------- auto refresh -------------------- */

  refreshSub?: Subscription;

  /* -------------------- lifecycle -------------------- */

  ngOnInit(): void {

    this.loadDashboard();

    /* refresh automatique toutes les 30 secondes */

    this.refreshSub = interval(30000).subscribe(() => {
      this.loadDashboard();
    });

  }

  ngOnDestroy(): void {
    this.refreshSub?.unsubscribe();
  }

  /* -------------------- load dashboard -------------------- */

  loadDashboard() {

    this.loading = true;

    /* KPI */

    this.dashboardService.getTotals().subscribe(res => {

      this.totalTheses = res.totalTheses;
      this.defendedTheses = res.defendedTheses;
      this.meetingsThisMonth = res.meetingsThisMonth;

      this.defendedVsOther = [
        { name: 'Soutenues', value: res.defendedTheses },
        { name: 'Non soutenues', value: res.totalTheses - res.defendedTheses }
      ];

    });

    /* theses par année */

    this.dashboardService.getThesesByYear().subscribe(data => {

      this.thesesByYear = data.map(d => ({
        name: d.year.toString(),
        value: d.count
      }));

    });

    /* soutenues par année */

    this.dashboardService.getDefendedByYear().subscribe(data => {

      this.statusDistribution = data.map(d => ({
        name: d.year.toString(),
        value: d.count
      }));

    });

    /* meetings */

    this.dashboardService.getMeetingsThisMonth().subscribe(res => {

      this.upcomingMeetings = res.upcoming.map(m => ({
        date: m.meetingDate,
        thesisTitle: 'Thesis #' + m.committeeId,
        committeeId: m.committeeId
      }));

      this.loading = false;

    });

  }

}