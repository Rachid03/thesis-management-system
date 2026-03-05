import { Component, inject, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { UserService } from '../../features/users/user.service';
@Component({
  selector: 'app-thesis-create-dialog',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule
  ],
  templateUrl: './thesis-create-dialog.html',
  styleUrls: ['./thesis-create-dialog.css']
})
export class ThesisCreateDialogComponent implements OnInit {

  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ThesisCreateDialogComponent>);
  private userService = inject(UserService);

  students: any[] = [];
  supervisors: any[] = [];

  statuses = [
    'IN_PROGRESS',
    'DEFENDED',
    'ABANDONED',
    'PROPOSED',
    'ACCEPTED',
    'REJECTED'
  ];

  form = this.fb.group({

    title: ['', Validators.required],

    startDate: ['', Validators.required],

    expectedDefenseDate: [''],

    status: ['IN_PROGRESS', Validators.required],

    studentId: ['', Validators.required],

    supervisorId: ['', Validators.required]

  });

  ngOnInit() {

    this.userService.getAllUsers().subscribe(users => {

      this.students = users.filter(u => u.role === 'DOCTORANT');

      this.supervisors = users.filter(u => u.role === 'SUPERVISOR');

    });

  }

  save() {

    if (this.form.invalid) return;
    console.log(this.form.value);
    this.dialogRef.close(this.form.value);

  }

  cancel() {

    this.dialogRef.close();

  }

}