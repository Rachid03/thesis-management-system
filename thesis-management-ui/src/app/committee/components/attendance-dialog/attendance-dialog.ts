import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog } from '@angular/material/dialog';
import { CommitteeApiService } from '../../services/committee-api.service';

import { MatDialogModule } from '@angular/material/dialog';
import { MatSlideToggleModule } from '@angular/material/slide-toggle';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';

import {
  MeetingAttendanceResponseDto,
  MeetingAttendanceCreateDto
} from '../../models/committee.models';

import { UserService } from '../../../features/users/user.service'; 

@Component({
  selector: 'app-attendance-dialog',
  templateUrl: './attendance-dialog.html',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatSlideToggleModule,
    MatTableModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule
  ]
})
export class AttendanceDialog implements OnInit {

  meetingId!: number;

  attendances: MeetingAttendanceResponseDto[] = [];

  users: any[] = []; 

  selectedUserId?: number; 
  displayedColumns = ['id', 'user', 'present', 'actions'];

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any,
    private api: CommitteeApiService,
    private userService: UserService ,
     private dialog: MatDialog
  ) {
    this.meetingId = data.meetingId;
  }

  ngOnInit(): void {

    this.loadAttendances();

    this.userService.getAllUsers().subscribe(users => {
      this.users = users;
    });

  }

  loadAttendances() {
    this.api.listAttendances(this.meetingId)
      .subscribe(data => this.attendances = data);
  }

  addAttendance() {

    if (!this.selectedUserId) return;

    const dto: MeetingAttendanceCreateDto = {
      userId: this.selectedUserId,
      present: true
    };

    this.api.markAttendance(this.meetingId, dto)
      .subscribe(() => {
        this.selectedUserId = undefined;
        this.loadAttendances();
      });

  }

  togglePresence(att: MeetingAttendanceResponseDto) {

    this.api.updateAttendance(
      this.meetingId,
      att.id,
      { present: !att.present }
    ).subscribe(() => this.loadAttendances());

  }

 deleteAttendance(attendanceId: number) {

  const dialogRef = this.dialog.open(ConfirmDialog, {

    width: '350px',

    data: {
      message: 'Are you sure you want to delete this attendance?'
    }

  });

  dialogRef.afterClosed().subscribe(result => {

    if (result) {

      this.api.deleteAttendance(
        this.meetingId,
        attendanceId
      ).subscribe(() => this.loadAttendances());

    }

  });

}

  getUserName(userId: number): string {

    const u = this.users.find(x => x.id === userId);

    return u ? `${u.firstName} ${u.lastName}` : userId.toString();

  }

}