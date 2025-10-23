import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AngularmatrialModule } from '../../angularmatrial/angularmatrial.module';
import { AuthService } from '../auth.service';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-logout',
  standalone: true,
  imports: [CommonModule,AngularmatrialModule],
  templateUrl: './logout.component.html',
  styleUrl: './logout.component.scss'
})
export class LogoutComponent {
hide: any;
clickEvent($event: MouseEvent) {
throw new Error('Method not implemented.');
}
  user: any;
  constructor(
    private router : Router,
  private authService:AuthService
  ){
    this.getdetails()
  }
  ngOninit(){
 
  }
  getdetails(){
        this.authService.getUserDetails().subscribe({
      next: (data) => {
        this.user = data;
      },
      error: (err) => {
        console.error('Error fetching user:', err);
      }
    });
  }

onLogout(): void {
  localStorage.removeItem('jwtToken');
  this.router.navigate(['/login']);
}
changepassword(){
 this.router.navigate(['/password'])
}
}
