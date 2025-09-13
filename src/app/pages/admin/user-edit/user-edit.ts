import { Component, OnInit } from '@angular/core';
import { CommonModule, Location } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { UserManagementService } from '../../../services/user-management';

@Component({
  selector: 'app-user-edit',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './user-edit.html',
  styleUrl: './user-edit.scss'
})

export class UserEditComponent implements OnInit {
  userForm: FormGroup;
  userId: string | null = null;

  constructor(
    private fb: FormBuilder,
    private route: ActivatedRoute,
    private router: Router,
    private location: Location,
    private userManagementService: UserManagementService
  ) {
    this.userForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      password: [''], // Le mot de passe est optionnel en modification
      password_confirmation: ['']
    });
  }

  ngOnInit(): void {
    this.userId = this.route.snapshot.paramMap.get('id');
    if (this.userId) {
      console.log('Chargement des données pour l\'employé ID:', this.userId);

      // On appelle le service pour récupérer les données de l'employé
      this.userManagementService.getEmployeeById(+this.userId).subscribe({
        next: (user) => {
          console.log('Données reçues :', user);
          // On utilise patchValue pour pré-remplir le formulaire
          // patchValue est intelligent : il ne remplit que les champs qui existent dans l'objet.
          this.userForm.patchValue(user);
        },
        error: (err) => {
          console.error('Erreur lors du chargement de l\'employé', err);
          alert('Impossible de charger les données de l\'employé.');
          this.router.navigate(['/admin/users']); // On redirige si l'employé n'est pas trouvé
        }
      });
    } else {
      this.router.navigate(['/admin/users']);
    }
  }

  onSubmit(): void {
    if (this.userForm.valid && this.userId) {
      console.log('Mise à jour de l\'employé :', this.userForm.value);
      // this.userManagementService.updateEmployee(+this.userId, this.userForm.value).subscribe(() => {
      //   this.router.navigate(['/admin/users']);
      // });
    }
  }

  goBack(): void {
    this.location.back();
  }
}
