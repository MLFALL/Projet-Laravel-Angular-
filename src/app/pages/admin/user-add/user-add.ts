import { Component } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { UserManagementService } from '../../../services/user-management';

@Component({
  selector: 'app-user-add',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-add.html',
  styleUrl: './user-add.scss'
})

export class UserAddComponent {
  userForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private router: Router,
    private location: Location,
    private userManagementService: UserManagementService
  ) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required]
    });
  }

  onSubmit(): void {
    if (this.userForm.valid) {
    console.log('Envoi des données à l\'API :', this.userForm.value);

    // On active l'appel au service
    this.userManagementService.addEmployee(this.userForm.value).subscribe({
      next: (response) => {
        // Succès !
        console.log('Employé créé avec succès :', response);
        alert('Employé créé avec succès !');
        // On redirige l'utilisateur vers la liste des employés
        this.router.navigate(['/admin/users']);
      },
      error: (err) => {
        // En cas d'erreur (ex: email déjà utilisé)
        console.error('Erreur lors de la création de l\'employé', err);
        // On pourrait afficher un message d'erreur plus précis ici
        alert('Une erreur est survenue. Vérifiez les informations (ex: l\'email est peut-être déjà utilisé).');
      }
    });
  }
  }

  goBack(): void {
    this.location.back();
  }
}
