import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-dashboard',
   standalone: true,
  imports: [CommonModule],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.scss'
})

export class EmployeeDashboardComponent implements OnInit {
  dashboardData: any;

  constructor(private http: HttpClient ) {}

  ngOnInit(): void {
    this.http.get('http://127.0.0.1:8000/api/employee/dashboard-data' ).subscribe({
      next: (data) => {
        this.dashboardData = data;
      },
      error: (err) => {
        console.error('Erreur de chargement du dashboard employé', err);
      }
    });
  }
}

