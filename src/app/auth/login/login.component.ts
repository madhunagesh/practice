import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../auth.service';
import { ToosterService } from '../../common/tooster.service';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { HttpClientModule } from '@angular/common/http';
import { AngularmatrialModule } from '../../angularmatrial/angularmatrial.module';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    MatSnackBarModule,
    AngularmatrialModule,
    HttpClientModule
  ],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.scss']
})
export class LoginComponent {
  LoginForm: FormGroup;
  submit: boolean = false;
  logintab: boolean = true;

  constructor(
    private toastService: ToosterService,
    private router: Router,
    private authService: AuthService,
    private formBuilder: FormBuilder,
    private snackBar: MatSnackBar
  ) {
    this.LoginForm = this.formBuilder.group({
      username: ['', Validators.required],
      password: ['', Validators.required]
    });
  }

  get f(): { [key: string]: AbstractControl } {
    return this.LoginForm.controls;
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
  onSubmit(): void {
    this.submit = true;

    if (this.LoginForm.invalid) {
      this.toastService.showError('Please fill in all required fields.');
      return;
    }

    const loginData = {
      email: this.LoginForm.value.username,
      password: this.LoginForm.value.password
    };

  this.authService.login(loginData).subscribe({
  next: (response: any) => {
    console.log('Login response:', response)

    if (response.success == true) {
      this.authService.setToken(response.message); 
      this.showSuccess('Login successful!');
      this.router.navigate(['/dashboard']);
    } else {
      this.showError('Login failed: Token not found');
    }
  },
  error: err => {
    console.error('Login failed:', err);
    this.showError('Login failed. Please check your credentials.');
  }
});


  }

  async signup(): Promise<void> {
    await this.router.navigate(['/signup']);
    this.logintab = window.location.href.includes('signup');
  }
}
