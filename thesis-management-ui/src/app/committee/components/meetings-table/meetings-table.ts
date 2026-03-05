import { Component, Input, OnInit } from '@angular/core';
import { CommitteeApiService } from '../../services/committee-api.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';
import { AttendanceDialog } from '../attendance-dialog/attendance-dialog';
import { AddMeetingDialog } from '../add-meeting-dialog/add-meeting-dialog';

import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';

import {
  CommitteeMeetingResponseDto
} from '../../models/committee.models';
import { PermissionService } from '../../../core/auth/permission.service';

@Component({
  selector: 'app-meetings-table',
  templateUrl: './meetings-table.html',
  styleUrls: ['./meetings-table.css'],
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule
  ]
})
export class MeetingsTable implements OnInit {

  @Input() committeeId!: number;
  @Input() studentName!: string;
  @Input() supervisorName!: string;
  @Input() thesisTitle!: string;

  meetings: CommitteeMeetingResponseDto[] = [];

  displayedColumns = [
    'id',
    'meetingDate',
    'remarks',
    'decision',
    'reportPath',
    'actions'
  ];

  constructor(
    private api: CommitteeApiService,
    private dialog: MatDialog,
    private perms: PermissionService,
  ) {}

  ngOnInit(): void {
    this.loadMeetings();
  }

  loadMeetings() {
    this.api.listMeetings(this.committeeId).subscribe({
      next: (data) => {
        this.meetings = data;
      }
    });
  }

  openAddMeetingDialog() {

    const dialogRef = this.dialog.open(AddMeetingDialog, {
      width: '700px',
      maxWidth: '95vw',
      maxHeight: '90vh',
      data: {
        committeeId: this.committeeId
      }
    });

    dialogRef.afterClosed().subscribe(result => {
      if (result) {
        this.loadMeetings();
      }
    });

  }

  openAttendance(meetingId: number) {

    this.dialog.open(AttendanceDialog, {
      width: '600px',
      data: { meetingId }
    });

  }

  deleteMeeting(meetingId: number) {

    const dialogRef = this.dialog.open(ConfirmDialog, {
      width: '350px',
      data: {
        message: 'Are you sure you want to delete this meeting?'
      }
    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {

        this.api.deleteMeeting(this.committeeId, meetingId)
          .subscribe(() => this.loadMeetings());

      }

    });

  }

  editMeeting(meeting: CommitteeMeetingResponseDto) {

    const dialogRef = this.dialog.open(AddMeetingDialog, {

      width: '700px',
      maxWidth: '95vw',
      maxHeight: '90vh',

      data: {
        committeeId: this.committeeId,
        meeting: meeting
      }

    });

    dialogRef.afterClosed().subscribe(result => {

      if (result) {
        this.loadMeetings();
      }

    });

  }

  openReport(meeting: CommitteeMeetingResponseDto) {

  const dialogRef = this.dialog.open(AddMeetingDialog, {

    width: '1100px',
    maxWidth: '95vw',
    height: '90vh',

    data: {
      committeeId: this.committeeId,
      meeting: meeting,
      reportOnly: true,
      studentName: this.studentName,
      supervisorName: this.supervisorName,
      thesisTitle: this.thesisTitle
    }

  });

  dialogRef.afterClosed().subscribe(result => {

    if (result) {
      this.loadMeetings();
    }

  });

}

can(permission: string): boolean {
  return this.perms.can(permission as any);
}
}