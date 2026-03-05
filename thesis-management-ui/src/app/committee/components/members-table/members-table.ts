import { Component, Input, OnInit } from '@angular/core';
import { CommitteeApiService } from '../../services/committee-api.service';
import { ConfirmDialog } from '../../../shared/confirm-dialog/confirm-dialog';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MatSortModule } from '@angular/material/sort';
import { MatTableModule } from '@angular/material/table';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { MatIconModule } from '@angular/material/icon';
import { MatDialog } from '@angular/material/dialog';
import { AddMemberDialog } from '../add-member-dialog/add-member-dialog';
import { UserService } from '../../../features/users/user.service';
import {
  CommitteeMemberResponseDto,
  CommitteeMemberCreateDto,
  CommitteeRole
} from '../../models/committee.models';
import { PermissionService } from '../../../core/auth/permission.service';

@Component({
  selector: 'app-members-table',
  templateUrl: './members-table.html',
  styleUrl: './members-table.css',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    MatTableModule,
    MatButtonModule,
    MatSelectModule,
    MatIconModule,
    MatSortModule
  ]
})
export class MembersTable implements OnInit {

  @Input()
  committeeId!: number;

  members: CommitteeMemberResponseDto[] = [];

  displayedColumns = ['id', 'user', 'year', 'role', 'actions'];

  selectedYear?: number;

  roles: CommitteeRole[] = ['PRESIDENT', 'MEMBER', 'REPORTER'];
  
 users: any[] = [];
 availableYears: number[] = [];


constructor(
  private api: CommitteeApiService,
  private dialog: MatDialog,
  private userService: UserService,
  private perms: PermissionService,
  
) {}

  ngOnInit(): void {
    this.loadMembers();
  }

  loadMembers(): void {

  this.api.listMembers(this.committeeId, this.selectedYear)
    .subscribe({

      next: (data) => {

        // mettre à jour le tableau
        this.members = data;

        // extraire toutes les années possibles
        const years = data.map(m => m.year);

        this.availableYears = [...new Set(years)]
          .sort((a, b) => b - a);

      }

    });

       this.userService.getAllUsers().subscribe(users => {
    this.users = users;
  });

  }

  getUserName(userId: number): string {

  const user = this.users.find(u => u.id === userId);

  return user ? `${user.firstName} ${user.lastName}` : userId.toString();

}

  filterByYear(year: number) {

    this.selectedYear = year;
    this.loadMembers();

  }


  openAddDialog() {

  const dialogRef = this.dialog.open(AddMemberDialog, {

    width: '400px',

    data: { committeeId: this.committeeId }

  });

  dialogRef.afterClosed().subscribe(result => {

    if (result) this.loadMembers();

  });

}

 
deleteMember(memberId: number) {

  const dialogRef = this.dialog.open(ConfirmDialog, {

    width: '350px',

    data: {
      message: 'Are you sure you want to delete this member?'
    }

  });

  dialogRef.afterClosed().subscribe(result => {

    if (result) {

      this.api.deleteMember(this.committeeId, memberId)
        .subscribe(() => this.loadMembers());

    }

  });

}

can(permission: string): boolean {
  return this.perms.can(permission as any);
}
}