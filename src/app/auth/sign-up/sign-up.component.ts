import { Component } from '@angular/core';
import { AbstractControl, FormBuilder, FormGroup, Validators } from '@angular/forms';
import Validation from '../../utils/validatis';
import { CommonModule } from '@angular/common';
import { Router, RouterModule } from '@angular/router';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { AuthService } from '../auth.service';
import { HttpClientModule } from '@angular/common/http';
import { MatSnackBar, MatSnackBarModule } from '@angular/material/snack-bar';
import { AngularmatrialModule } from '../../angularmatrial/angularmatrial.module';

@Component({
  selector: 'app-sign-up',
  standalone: true,
  imports: [
    FormsModule,
    ReactiveFormsModule,
    RouterModule,
    CommonModule,
    AngularmatrialModule,
    MatSnackBarModule,
    HttpClientModule
  ],
  templateUrl: './sign-up.component.html',
  styleUrl: './sign-up.component.scss'
})
export class SignUpComponent {
  form!: FormGroup;
  submitted = false;
  selectedFile: File | null = null;
previewUrl: string | ArrayBuffer | null = null;
roles = ['USER', 'ADMIN', 'MODERATOR']; 


  constructor(private formBuilder: FormBuilder,private snackBar: MatSnackBar, private authService: AuthService,private router: Router,) {}

  ngOnInit(): void {
    this.form = this.formBuilder.group(
  {
    id: [],  // Optional - backend usually generates this
    name: ['', Validators.required],
    mobile: ['', [Validators.required, Validators.pattern('^[6-9]\\d{9}$')]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(40)]],
     role: ['', Validators.required] ,
    confirmPassword: ['', Validators.required],
  },
  {
    validators: [Validation.match('password', 'confirmPassword')],
  }
);

  }

  get f(): { [key: string]: AbstractControl } {
    return this.form.controls;
  }
showSuccess(message: any): void {
  console.log('Toast Success:', message);  
  this.snackBar.open(typeof message === 'string' ? message : 'An error occurred.', 'X', {
    duration: 3000,
    horizontalPosition: 'right',
    verticalPosition: 'top',
    panelClass: ['snackbar-success']
  });
}
showError(message: any): void {
  this.snackBar.open(typeof message === 'string' ? message : 'An error occurred.', 'X', {
    duration: 3000,
    horizontalPosition: 'right',
    verticalPosition: 'top',
    panelClass: ['snackbar-failure']
  });
}
onFileChange(event: any) {
  const file = event.target.files[0];
  if (file) {
    this.selectedFile = file;
  }
}
triggerFileInput() {
  const fileInput = document.getElementById('profileImageInput') as HTMLInputElement;
  fileInput?.click();
}
 onSubmit(): void {
  this.submitted = true;

  if (this.form.invalid) return;
const formData = new FormData();

  const userPayload = {
    name: this.form.value.name,
    mobile: this.form.value.mobile,
    email: this.form.value.email,
    role:this.form.value.role,
    password: this.form.value.password,
    confirmPassword: this.form.value.confirmPassword
  };
formData.append('user', new Blob([JSON.stringify(userPayload)], { type: 'application/json' }));

  if (this.selectedFile) {
    formData.append('image', this.selectedFile);
  }
  this.authService.signUp(formData).subscribe({
    next: (response: any) => {
      const message = typeof response === 'string' ? response : response?.message ;
      this.showSuccess(message);
      this.router.navigate(['/login']);
    },
    error: (error) => {
      const message =
        typeof error.error === 'string'
          ? error.error
          : error.error?.message || 'Signup failed.';
      this.showError(message);
      console.error('SignUp Error:', error);
    }
  });
}

}
