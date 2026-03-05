import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { UserService } from '../user.service';
import { User } from '../user';
import { MatButtonModule } from '@angular/material/button';
import { MatTableModule, MatTableDataSource } from '@angular/material/table';
import { MatPaginatorModule, MatPaginator } from '@angular/material/paginator';
import { MatSortModule, MatSort } from '@angular/material/sort';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatIconModule } from '@angular/material/icon';
import { MatTooltipModule } from '@angular/material/tooltip';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { UserCreateDialogComponent } from '../../../users/user-create-dialog/user-create-dialog';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { UserEditDialogComponent } from '../../../users/user-edit-dialog/user-edit-dialog';
import { UserViewDialogComponent } from '../../../users/user-view-dialog/user-view-dialog'
import { UserDeleteDialogComponent } from '../../../users/user-delete-dialog/user-delete-dialog'
import { PermissionService } from '../../../core/auth/permission.service';
@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [
    CommonModule,
    MatTableModule,
    MatPaginatorModule,
    MatSortModule,
    MatFormFieldModule,
    MatInputModule,
    MatButtonModule,
    MatIconModule,
    MatTooltipModule,
    MatDialogModule,
    MatSnackBarModule
  ],
  templateUrl: './user-list.html',
  styleUrl: './user-list.css'
})
export class UserListComponent implements OnInit, AfterViewInit {

  displayedColumns: string[] = ['id', 'firstName', 'lastName', 'email', 'role', 'actions'];

  dataSource = new MatTableDataSource<User>();

  @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;

  constructor(private userService: UserService ,      
              private dialog: MatDialog,
              private snackBar: MatSnackBar,
              private perms: PermissionService,
  ) {}


  private loadUsers(): void {
  this.userService.getAllUsers().subscribe({
    next: (data) => (this.dataSource.data = data),
    error: (error) => console.error('Error loading users', error)
  });
}


  ngOnInit(): void {

    this.loadUsers();
   

  }

  ngAfterViewInit(): void {

    this.dataSource.paginator = this.paginator;
    this.dataSource.sort = this.sort;

  }

  applyFilter(event: Event): void {

    const filterValue = (event.target as HTMLInputElement).value;
    this.dataSource.filter = filterValue.trim().toLowerCase();

  }



  onAddUser(): void {

  const dialogRef = this.dialog.open(UserCreateDialogComponent, {
    width: '650px'
  });

  dialogRef.afterClosed().subscribe(result => {

    if (!result) return;
     
    this.userService.createUser(result).subscribe({
     
      next: () => {

        this.loadUsers();

        this.snackBar.open(
          'User created successfully',
          'Close',
          {
            duration: 3000,
            panelClass: ['snackbar-success']
          }
        );

      },

      error: () => {

        this.snackBar.open(
          'Error creating user',
          'Close',
          {
            duration: 3000,
            panelClass: ['snackbar-error']
          }
        );

      }

    });

  });

}


onEdit(user: any): void {

  const dialogRef = this.dialog.open(UserEditDialogComponent, {
    width: '600px',
    data: user
  });

  dialogRef.afterClosed().subscribe(result => {

    if (!result) return;

    this.userService.updateUser(user.id, result).subscribe({

      next: () => {

        this.loadUsers();

        this.snackBar.open(
          'User updated successfully',
          'Close',
          { duration: 3000, panelClass: 'snackbar-success' }
        );

      },

      error: () => {

        this.snackBar.open(
          'Error updating user',
          'Close',
          { duration: 3000, panelClass: 'snackbar-error' }
        );

      }

    });

  });

}

onView(user: any): void {

  this.dialog.open(UserViewDialogComponent, {
    width: '500px',
    data: user
  });

}



onDelete(user: any): void {

  const dialogRef = this.dialog.open(UserDeleteDialogComponent, {
    width: '400px',
    data: user
  });

  dialogRef.afterClosed().subscribe(confirm => {

    if (!confirm) return;

    this.userService.deleteUser(user.id).subscribe({

      next: () => {

        this.loadUsers();

        this.snackBar.open(
          'User deleted successfully',
          'Close',
          {
            duration: 3000,
            panelClass: 'snackbar-success'
          }
        );

      },

      error: () => {

        this.snackBar.open(
          'Error deleting user',
          'Close',
          {
            duration: 3000,
            panelClass: 'snackbar-error'
          }
        );

      }

    });

  });

}

can(permission: string): boolean {
  return this.perms.can(permission as any);
}

}


