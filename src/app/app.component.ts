import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
// import { DashboardComponent } from './auth/dashboard/dashboard.component';

@Component({
  standalone: true,
  selector: 'app-root',
  templateUrl: './app.component.html',
  imports: [RouterOutlet]
})
export class AppComponent { }
