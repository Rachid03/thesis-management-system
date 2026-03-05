import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommitteeApiService } from '../../services/committee-api.service';
import { CommitteeRole } from '../../models/committee.models';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatSelectModule } from '@angular/material/select';
import { UserService } from '../../../features/users/user.service';

@Component({
  selector: 'app-add-member-dialog',
  standalone: true,
  templateUrl: './add-member-dialog.html',
  styleUrls: ['./add-member-dialog.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatSelectModule
  ]
})
export class AddMemberDialog implements OnInit {

  form!: FormGroup;
  roles: CommitteeRole[] = ['PRESIDENT', 'MEMBER', 'REPORTER'];
  users: any[] = [];
  years: number[] = [];

  constructor(
    private fb: FormBuilder,
    private api: CommitteeApiService,
    private userService: UserService,
    private dialogRef: MatDialogRef<AddMemberDialog>,
    @Inject(MAT_DIALOG_DATA) public data: { committeeId: number }
  ) {}

  ngOnInit() {
    const currentYear = new Date().getFullYear();
    this.years = [currentYear - 1, currentYear, currentYear + 1];

    this.userService.getAllUsers().subscribe(users => {
      this.users = users;
    });

    this.form = this.fb.group({
      userId: ['', Validators.required],
      year: [currentYear, Validators.required],
      role: ['MEMBER', Validators.required]
    });
  }

  save() {
    if (this.form.invalid) return;
    this.api.addMember(this.data.committeeId, this.form.value).subscribe({
      next: () => this.dialogRef.close(true)
    });
  }

  cancel() {
    this.dialogRef.close();
  }
}