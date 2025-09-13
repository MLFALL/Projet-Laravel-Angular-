import { Component } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-employee-navbar',
  standalone: true,
  imports: [RouterLink, RouterLinkActive],
  templateUrl: './employee-navbar.html',
  styleUrl: './employee-navbar.scss'
})

export class EmployeeNavbarComponent {
  constructor(private authService: AuthService) {}

  logout(): void {
    this.authService.logout();
  }
}

