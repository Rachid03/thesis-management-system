import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';

import { MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';

type UserRole = 'DOCTORANT' | 'SUPERVISOR' | 'ADMIN' | 'COMMITTEE_MEMBER';

@Component({
  selector: 'app-user-create-dialog',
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
  templateUrl: './user-create-dialog.html',
  styleUrl: './user-create-dialog.css'
})
export class UserCreateDialogComponent {

  private fb = inject(FormBuilder);
  private dialogRef = inject(MatDialogRef<UserCreateDialogComponent>);

  roles: UserRole[] = ['DOCTORANT', 'SUPERVISOR', 'ADMIN','COMMITTEE_MEMBER'];

  form = this.fb.group({
    firstName: ['', [Validators.required, Validators.minLength(2)]],
    lastName: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    role: ['DOCTORANT' as UserRole, [Validators.required]]
  });

  cancel(): void {
    this.dialogRef.close(null);
  }

  save(): void {
    if (this.form.invalid) return;
    this.dialogRef.close(this.form.value); // on renvoie les données au parent
  }
}