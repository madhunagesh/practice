import { Component, Inject } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { MAT_DIALOG_DATA, MatDialogModule, MatDialogRef } from '@angular/material/dialog';
import { AngularmatrialModule } from '../../angularmatrial/angularmatrial.module';
import { HttpClientModule } from '@angular/common/http';
import { CommonModule } from '@angular/common';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatButtonModule } from '@angular/material/button';

@Component({
  selector: 'app-newuser',
  standalone: true,
  imports: [    ReactiveFormsModule,
    MatDialogModule,
    MatFormFieldModule,
    AngularmatrialModule,
    MatInputModule,
    MatButtonModule,
    CommonModule],
  templateUrl: './newuser.component.html',
  styleUrl: './newuser.component.scss'
})
export class NewuserComponent {

   userForm!: FormGroup;
minDate: Date;
maxDate: Date;
  startAt: Date;
 isEditMode: boolean = false;
  headingText: string = 'Create User';
  constructor(
      public dialogRef: MatDialogRef<NewuserComponent>,
    @Inject(MAT_DIALOG_DATA) public data: any,
    private fb: FormBuilder
  ) {
     this.isEditMode = !!data?.id && !!data?.firstname;
 this.headingText = this.isEditMode ? 'Update User' : 'Create User';
     this.minDate = new Date(1900, 0, 1);            
  this.maxDate = new Date(2014, 11, 31);          
  this.startAt = new Date(2000, 0, 1);  


    this.userForm = this.fb.group({
      firstname: ['', Validators.required],
      lastname: ['', Validators.required],
      gender: ['', Validators.required],
      fathername: ['', Validators.required],
      place: ['', Validators.required],
     email: ['', [Validators.required, Validators.email]],
     birthdate: ['', Validators.required]  
    });
    if (data) {
      this.userForm.patchValue({
        firstname: data.firstname || '',
        lastname: data.lastname || '',
        gender: data.gender || '',
        fathername: data.fathername || '',
        place: data.place || '',
        email: data.email || '',
        birthdate: data.birthdate || '',
      });
    }
  }


onSubmit(): void { 
  if (this.userForm.invalid) {
    this.userForm.markAllAsTouched();
    return;
  }

  const user = this.userForm.value;
  user.creatorId = this.data?.creatorId;
  this.dialogRef.close(user);
}
  onCancel(): void {
    this.dialogRef.close(null);
  }
}
