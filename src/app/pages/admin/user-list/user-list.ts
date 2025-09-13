import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router'; 
import { User } from '../../../models/user';
import { UserManagementService } from '../../../services/user-management';


@Component({
  selector: 'app-user-list',
  standalone: true,
  imports: [CommonModule, RouterLink],
  templateUrl: './user-list.html',
  styleUrl: './user-list.scss'
})

export class UserListComponent implements OnInit {
  employees: User[] = [];

  constructor(private userManagementService: UserManagementService) {}

  ngOnInit(): void {
    this.loadEmployees();
  }

  loadEmployees(): void {
    this.userManagementService.getEmployees().subscribe({
      next: (data) => {
        this.employees = data;
        console.log('Employés chargés :', this.employees);
      },
      error: (err) => console.error('Erreur lors du chargement des employés', err)
    });
  }

  deleteEmployee(id: number): void {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet employé ?')) {
      this.userManagementService.deleteEmployee(id).subscribe({
        next: () => {
          alert('Employé supprimé avec succès !');
          this.loadEmployees(); // On recharge la liste
        },
        error: (err) => alert('Erreur lors de la suppression de l\'employé.')
      });
    }
  }
}
