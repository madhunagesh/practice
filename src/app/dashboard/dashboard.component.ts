import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';
import { AngularmatrialModule } from '../angularmatrial/angularmatrial.module';
import { HttpClientModule } from '@angular/common/http';
import { CdkTableDataSourceInput } from '@angular/cdk/table';
import { AuthService } from '../auth/auth.service';
import { ToosterService } from '../common/tooster.service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { NewuserComponent } from '../auth/newuser/newuser.component';
import { MatDialog } from '@angular/material/dialog';
import { LogoutComponent } from '../auth/logout/logout.component';
import { ConfirmdialougeComponent } from '../auth/confirmdialouge/confirmdialouge.component';
import { TokenUtil } from '../auth/token.util';
@Component({
  selector: 'app-dashboard',
  standalone: true,
  imports: [CommonModule,
    LogoutComponent,
    AngularmatrialModule,
      HttpClientModule],
  templateUrl: './dashboard.component.html',
  styleUrls: ['./dashboard.component.scss']
})
export class DashboardComponent {

  myData!: any[];
displayedColumns: string[] = [
  'id',
  'firstname',
  'lastname',
  'gender',
  'fathername',
  'date_of_birth', 
  'place',
  'email',
  'actions'
];


dataSource: any;
users: any;
  loading!: boolean;
  searchResults: any;
  creatorId: number | undefined;
  role: any;
  constructor( private authService: AuthService,
   private snackBar: MatSnackBar,
   private dialog: MatDialog, ){

  }
ngOnInit(): void {
    this.fetchUsers()
  }
  showSuccess(message: string): void {
  console.log('Toast Success:', message);  
  this.snackBar.open(message, 'X', {
    duration: 3000,
    horizontalPosition: 'right',
    verticalPosition: 'top',
    panelClass: ['snackbar-success']
  });
}
showError(message: string): void {
    this.snackBar.open(message, 'X', {
      duration: 3000,
      horizontalPosition: 'right',
      verticalPosition: 'top',
      panelClass: ['snackbar-failure']
    });
  }
onAddUser(): void {
const token:any = localStorage.getItem('jwtToken');
  const payload = TokenUtil.decodeToken(token);
  const creatorId = payload?.userId;

  const dialogRef = this.dialog.open(NewuserComponent, {
    data: { id: creatorId } // 
  });

  dialogRef.afterClosed().subscribe((user) => {
  console.log('User to create:', user); 
  this.authService.createuser(user).subscribe(() => this.fetchUsers());
});


}



onEdit(id: number): void {
  this.authService.getUserById(id).subscribe({
    next: (userData) => {
      console.log(userData)
      const dialogRef = this.dialog.open(NewuserComponent, {
        data: userData,
      });

      dialogRef.afterClosed().subscribe((updatedUser) => {
        if (updatedUser) {
          updatedUser.id = id;

          this.authService.updateUser(updatedUser).subscribe({
            next: () => {
              this.showSuccess('User updated successfully');
              console.log('User updated successfully');
             
              this.fetchUsers(); 
            },
            error: (error) => {
              console.error('Failed to update user:', error);
            }
          });
        }
      });
    },
    error: (error) => {
      console.error('Failed to fetch user by id', error);
    }
  });
}
fetchUsers() {
  const token = localStorage.getItem('jwtToken');
  if (!token) {
    this.showError('Token not found');
    return;
  }

  const payload = TokenUtil.decodeToken(token); 
  this.creatorId = payload?.userId;
  this.role = payload?.role;

  if (!this.creatorId || !this.role) {
    this.showError('Invalid token payload');
    return;
  }


  if (this.role === 'ADMIN') {
    this.authService.getusers().subscribe({
      next: (res) => {
        console.log('🟢 Admin fetched all users:', res);
        this.dataSource = res;
      },
      error: (err) => this.showError('Failed to load users')
    });
  } else {
    // ✅ USER can see only their created users
    this.authService.getUsersByCreator(this.creatorId).subscribe({
      next: (res) => {
        console.log('🟢 Creator\'s users fetched:', res);
        this.dataSource = res;
      },
      error: (err) => this.showError('Failed to load your users')
    });
  }
}

onDelete(id: number): void {
  const dialogRef = this.dialog.open(ConfirmdialougeComponent);

  dialogRef.afterClosed().subscribe(result => {
    if (result === true) {
      this.authService.deleteUser(id).subscribe({
        next: () => {
          this.snackBar.open('User deleted successfully ✅', 'X', {
            duration: 3000,
            verticalPosition: 'top'
          });
          this.fetchUsers(); 
        },
        error: (err) => {
          console.error('Delete failed:', err);
          this.snackBar.open('❌ Failed to delete user.', 'X', {
            duration: 4000,
            verticalPosition: 'top'
          });
        }
      });
    }
  });
}
onSearch(e: any) {
  const value = e.target.value.trim();
  if (value.length > 4) {
    this.authService.searchuser(value).subscribe({
      next: (res) => {
        console.log('Search results:', res);
        this.dataSource = res;
      },
      error: (err) => console.error('Search failed', err)
    });
  } else {
    this.fetchUsers(); // restore full list if input is cleared
  }
}
}


