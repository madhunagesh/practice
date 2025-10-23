import { CommonModule } from '@angular/common';
import {  HttpClientModule } from '@angular/common/http';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { MatSnackBar } from '@angular/material/snack-bar';
import { AngularmatrialModule } from '../../angularmatrial/angularmatrial.module';
import { TokenUtil } from '../token.util';
import { AuthService } from '../auth.service';
import { Router } from '@angular/router';
import { Location } from '@angular/common';
@Component({
  selector: 'app-forgotpassword',
  standalone: true,
  imports: [
     CommonModule,
    FormsModule,
    ReactiveFormsModule,
   AngularmatrialModule,
    AngularmatrialModule,
    HttpClientModule
  ],
  templateUrl: './forgotpassword.component.html',
  styleUrl: './forgotpassword.component.scss'
})
export class ForgotpasswordComponent {
PasswordchangeForm: FormGroup;
  email: any;

  constructor(
    private fb: FormBuilder,
    private auth :AuthService,
     private router: Router,
     private location: Location,
     private snackBar: MatSnackBar) {
      const token:any = localStorage.getItem('jwtToken');
    // console.log(token)
     const payload:any = TokenUtil.decodeToken(token);
     console.log(payload)
     this.email = payload.sub
   
    this.PasswordchangeForm = this.fb.group({
      email: [],
      oldPassword: ['', Validators.required],
      newPassword: ['', [Validators.required, Validators.minLength(6)]]
    });
  }

onSubmit() {
  if (this.PasswordchangeForm.valid) {
    const payload = this.PasswordchangeForm.value;

    this.auth.changepassword(payload).subscribe({
      next: (res: string) => {
       this.router.navigate(['login'])
        this.showSuccess(res); 
      },
      error: (err) => {
        const errorMsg = typeof err?.error === 'string' ? err.error : 'Something went wrong';
        this.showError(errorMsg); 
      }
    });
  } else {
    this.showError('Please fill out all fields correctly.');
  }
}


goBack(): void {
  this.location.back();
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
}
