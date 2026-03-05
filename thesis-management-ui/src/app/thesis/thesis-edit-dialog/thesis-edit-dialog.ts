import { Component, Inject, OnInit, inject } from '@angular/core';
import { CommonModule } from '@angular/common';

import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import {
  MAT_DIALOG_DATA,
  MatDialogRef,
  MatDialogModule
} from '@angular/material/dialog';

import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

import { UserService } from '../../features/users/user.service';

@Component({
  selector: 'app-thesis-edit-dialog',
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
  templateUrl: './thesis-edit-dialog.html',
  styleUrls: ['./thesis-edit-dialog.css']
})
export class ThesisEditDialogComponent implements OnInit {

  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<ThesisEditDialogComponent>);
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

    status: ['', Validators.required],

    studentId: ['', Validators.required],

    supervisorId: ['', Validators.required]

  });

  constructor(@Inject(MAT_DIALOG_DATA) public thesis: any) {}

  ngOnInit() {

    this.userService.getAllUsers().subscribe(users => {

      this.students = users.filter(u => u.role === 'DOCTORANT');

      this.supervisors = users.filter(u => u.role === 'SUPERVISOR');

    });

    // pré-remplir le formulaire
    this.form.patchValue({

      title: this.thesis.title,

      startDate: this.thesis.startDate,

      expectedDefenseDate: this.thesis.expectedDefenseDate,

      status: this.thesis.status,

      studentId: this.thesis.studentId,

      supervisorId: this.thesis.supervisorId

    });

  }

  save() {

    if (this.form.invalid) return;

    this.dialogRef.close(this.form.value);

  }

  cancel() {

    this.dialogRef.close();

  }

}