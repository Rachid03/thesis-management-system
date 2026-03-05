import { Component, OnInit, ViewChild } from '@angular/core';
import { CommonModule } from '@angular/common';

import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatSort, MatSortModule } from '@angular/material/sort';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { MatIconModule } from '@angular/material/icon';
import { MatButtonModule } from '@angular/material/button';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { ThesisService } from '../thesis.service';
import { Thesis } from '../thesis';
import { ThesisCreateDialogComponent } from '../../../thesis/thesis-create-dialog/thesis-create-dialog';
import { ThesisEditDialogComponent } from '../../../thesis/thesis-edit-dialog/thesis-edit-dialog';
import { ThesisViewDialogComponent } from '../../../thesis/thesis-view-dialog/thesis-view-dialog';
import { ThesisDeleteDialogComponent } from '../../../thesis/thesis-delete-dialog/thesis-delete-dialog';
import { PermissionService } from '../../../core/auth/permission.service';
@Component({
  selector: 'app-thesis-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatDialogModule,
    MatSnackBarModule,
    MatIconModule,
    MatButtonModule,
    MatFormFieldModule,
    MatInputModule
  ],
  templateUrl: './thesis-list.html',
  styleUrl: './thesis-list.css'
})
export class ThesisListComponent implements OnInit {

  displayedColumns = [
    'id',
    'title',
    'studentName',
    'supervisorName',
    'status',
    'currentYear',
    'actions'
  ];

  dataSource = new MatTableDataSource<Thesis>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(
    private thesisService: ThesisService,
    private snackBar: MatSnackBar,
    private dialog: MatDialog,
    private perms: PermissionService
  ) {}

  applyFilter(event: Event): void {

  const filterValue = (event.target as HTMLInputElement).value;

  this.dataSource.filter = filterValue.trim().toLowerCase();

}
  ngOnInit() {
    this.load();
    setInterval(() => {

    this.load();

  }, 5000);
    this.dataSource.filterPredicate = (data: any, filter: string) => {

  return (
    data.id.toString().includes(filter) ||
    data.title.toLowerCase().includes(filter) ||
    data.studentName.toLowerCase().includes(filter) ||
    data.supervisorName.toLowerCase().includes(filter) ||
    data.status.toLowerCase().includes(filter) ||
    data.currentYear.toString().includes(filter)
  );

};
  }

  load() {

    this.thesisService.getAll().subscribe({

      next: data => {

        this.dataSource.data = data;
        this.dataSource.paginator = this.paginator;
        this.dataSource.sort = this.sort;

      },

      error: () => {

        this.snackBar.open(
          'Error loading theses',
          'Close',
          { panelClass: 'snackbar-error' }
        );

      }

    });

  }
  getStatusClass(status: string): string {

    switch (status) {

      case 'IN_PROGRESS':
        return 'status-in-progress';

      case 'DEFENDED':
        return 'status-defended';

      case 'ABANDONED':
        return 'status-abandoned';

      case 'PROPOSED':
        return 'status-proposed';

      case 'ACCEPTED':
        return 'status-accepted';

      case 'REJECTED':
        return 'status-rejected';

      default:
        return '';

    }

}

  onAddThesis(): void {

  const dialogRef = this.dialog.open(ThesisCreateDialogComponent, {
    width: '600px'
  });

  dialogRef.afterClosed().subscribe(result => {

    if (!result) return;

    this.thesisService.create(result).subscribe({

      next: () => {

        this.load();

        this.snackBar.open(
          'Thesis created successfully',
          'Close',
          { panelClass: 'snackbar-success' }
        );

      },

      error: () => {

        this.snackBar.open(
          'Error creating thesis',
          'Close',
          { panelClass: 'snackbar-error' }
        );

      }

    });

  });

}

 
onEditThesis(thesis: any): void {

  const dialogRef = this.dialog.open(ThesisEditDialogComponent, {
    width: '600px',
    data: thesis
  });

  dialogRef.afterClosed().subscribe(result => {

    if (!result) return;

    this.thesisService.update(thesis.id, result).subscribe({

      next: () => {

        this.load();

        this.snackBar.open(
          'Thesis updated successfully',
          'Close',
          { panelClass: 'snackbar-success' }
        );

      },

      error: () => {

        this.snackBar.open(
          'Error updating thesis',
          'Close',
          { panelClass: 'snackbar-error' }
        );

      }

    });

  });

}

 onViewThesis(thesis: any): void {

  this.dialog.open(ThesisViewDialogComponent, {
    width: '600px',
    data: thesis
  });

}
 
onDeleteThesis(thesis: any): void {

  const dialogRef = this.dialog.open(ThesisDeleteDialogComponent, {
    width: '450px',
    data: thesis
  });

  dialogRef.afterClosed().subscribe(confirm => {

    if (!confirm) return;

    this.thesisService.delete(thesis.id).subscribe({

      next: () => {

        this.load();

        this.snackBar.open(
          'Thesis deleted successfully',
          'Close',
          { duration: 3000, panelClass: 'snackbar-success' }
        );

      },

      error: () => {

        this.snackBar.open(
          'Error deleting thesis',
          'Close',
          { duration: 3000, panelClass: 'snackbar-error' }
        );

      }

    });

  });

}

can(permission: string): boolean {
  return this.perms.can(permission as any);
}
}