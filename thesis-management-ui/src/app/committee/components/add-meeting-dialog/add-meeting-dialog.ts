import { Component, Inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommitteeApiService } from '../../services/committee-api.service';
import { CommonModule } from '@angular/common';
import { QuillModule } from 'ngx-quill';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';
import { MatDatepickerModule } from '@angular/material/datepicker';
import { MatNativeDateModule } from '@angular/material/core';
import { HttpClient } from '@angular/common/http';
import { PermissionService } from '../../../core/auth/permission.service';


@Component({
  selector: 'app-add-meeting-dialog',
  standalone: true,
  templateUrl: './add-meeting-dialog.html',
  styleUrls: ['./add-meeting-dialog.css'],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatDatepickerModule,
    MatNativeDateModule,
    QuillModule
  ]
})
export class AddMeetingDialog implements OnInit {

  form!: FormGroup;

  constructor(
    private fb: FormBuilder,
    private api: CommitteeApiService,
      private perms: PermissionService,
    private dialogRef: MatDialogRef<AddMeetingDialog>,
    @Inject(MAT_DIALOG_DATA)
public data: {
  committeeId: number;
  meeting?: any;

  reportOnly?: boolean;

  studentName?: string;
  studentEmail?: string;
  supervisorName?: string;
  thesisTitle?: string;
},private http: HttpClient
  ) {}

  

ngOnInit() {
    console.log("DATA RECEIVED:", this.data);

  this.form = this.fb.group({

    meetingDate: [new Date(), Validators.required],

    remarks: [''],

    decision: [''],

    reportPath: ['']

  });

  // MODE UPDATE
  if (this.data.meeting) {

    this.form.patchValue({

      meetingDate: new Date(this.data.meeting.meetingDate),

      remarks: this.data.meeting.remarks,

      decision: this.data.meeting.decision,

      reportPath: this.data.meeting.reportPath

    });

  }

}

  

  save() {

  if (this.form.invalid) return;

  const value = this.form.value;

  const dto = {

    meetingDate: this.formatDate(value.meetingDate),

    remarks: value.remarks,

    decision: value.decision,

    reportPath: value.reportPath

  };

  // UPDATE
  if (this.data.meeting) {

    this.api.updateMeeting(
      this.data.committeeId,
      this.data.meeting.id,
      dto
    ).subscribe({

      next: () => this.dialogRef.close(true)

    });

  }

  // CREATE
  else {

    this.api.createMeeting(
      this.data.committeeId,
      dto
    ).subscribe({

      next: () => this.dialogRef.close(true)

    });

  }

}

 cancel() {

    this.dialogRef.close();

  }

  private formatDate(date: Date): string {

    return date.toISOString().substring(0, 10);

  }

  uploadImage(file: File) {

  const formData = new FormData();
  formData.append('file', file);

  return this.http.post(
    'http://localhost:8080/api/files/upload-image',
    formData,
    { responseType: 'text' }
  );
}

 downloadPdf() {

  const v = this.form.value;

  const payload = {

    title: "Rapport de réunion",

    doctoralStudent: this.data.studentName,

    supervisor: this.data.supervisorName,
    thesisTitle: this.data.thesisTitle,

    meetingDate: this.formatDate(
  v.meetingDate ?? new Date(this.data.meeting?.meetingDate)
),

    reportHtml: v.reportPath

  };

  this.api.generateReportPdf(payload).subscribe({

    next: blob => {

      const url = window.URL.createObjectURL(blob);

      const a = document.createElement('a');
      a.href = url;
      a.download = "rapport.pdf";
      a.click();

      window.URL.revokeObjectURL(url);

    },

    error: async err => {

      const text = await err.error.text();
      console.error("BACKEND ERROR:", text);

    }

  });

}

can(permission: string): boolean {
  return this.perms.can(permission as any);
}

}