import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { EmployeeNavbarComponent } from '../../components/employee-navbar/employee-navbar';

@Component({
  selector: 'app-employee-layout',
   standalone: true,
  imports: [RouterOutlet,EmployeeNavbarComponent ],
  templateUrl: './employee-layout.html',
  styleUrl: './employee-layout.scss'
})

export class EmployeeLayoutComponent {

  
}
