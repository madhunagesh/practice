import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { AngularmatrialModule } from '../../angularmatrial/angularmatrial.module';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-confirmdialouge',
  standalone: true,
  imports: [CommonModule,AngularmatrialModule],
  templateUrl: './confirmdialouge.component.html',
  styleUrl: './confirmdialouge.component.scss'
})
export class ConfirmdialougeComponent {
constructor(public dialogRef: MatDialogRef<ConfirmdialougeComponent>){

}

}
