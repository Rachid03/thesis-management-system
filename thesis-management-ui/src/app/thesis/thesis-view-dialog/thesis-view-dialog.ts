import { Component, Inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { MatDialogRef } from '@angular/material/dialog';
import { MAT_DIALOG_DATA, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommitteeResponseDto } from '../../committee/models/committee.models';
import { CommitteeApiService } from '../../committee/services/committee-api.service';
import { MatDividerModule } from '@angular/material/divider';
@Component({
  selector: 'app-thesis-view-dialog',
  standalone: true,
  imports: [
    CommonModule,
    MatDialogModule,
    MatButtonModule,
    MatIconModule,
    MatDividerModule
  ],
  templateUrl: './thesis-view-dialog.html',
  styleUrl: './thesis-view-dialog.css'
})
export class ThesisViewDialogComponent {

  committee?: CommitteeResponseDto;

  constructor(
  @Inject(MAT_DIALOG_DATA) public thesis: any,
  private router: Router,
  private dialogRef: MatDialogRef<ThesisViewDialogComponent>,
  private CommitteeApiService: CommitteeApiService
) {}

ngOnInit(): void {

  console.log("Thesis ID:", this.thesis.id);

  this.CommitteeApiService
    .getCommitteeByThesis(this.thesis.id)
    .subscribe({

      next: (c) => {
        console.log("Committee trouvé :", c);
        this.committee = c;
      },

      error: (err) => {
        console.log("Erreur committee :", err);
        this.committee = undefined;
      }

    });

}

  getStatusClass(status: string): string {
    if (!status) return '';
    return 'status-' + status.toLowerCase().replace('_', '-');
  }

  openCommittee() {

  this.dialogRef.close();

  this.router.navigate(['/theses', this.thesis.id, 'committee']);

}

createCommittee() {

  this.dialogRef.close();

  this.router.navigate([
    '/theses',
    this.thesis.id,
    'committee',
    
  ]);

}
}