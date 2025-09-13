// DANS : src/app/pages/register/register.ts

import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Router, RouterLink } from '@angular/router'; 
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './register.html',
  styleUrl: './register.scss'
})
export class RegisterComponent {
  registerForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.registerForm = this.fb.group({
      name: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      // --- LIGNE SUPPRIMÉE ---
      // role: ['client', Validators.required], 
      password: ['', [Validators.required, Validators.minLength(8)]],
      password_confirmation: ['', Validators.required]
    });
  }

  onSubmit() {
    if (this.registerForm.valid) {
      // Le reste de la méthode ne change pas
      this.authService.register(this.registerForm.value).subscribe({
        next: (response) => {
          console.log('Inscription réussie !', response);
          alert('Inscription réussie ! Vous pouvez maintenant vous connecter.');
          this.router.navigate(['/login']);
        },
        error: (err) => {
          console.error('Erreur brute d\'inscription:', err);

          if (err.status === 422 && err.error.errors) {
            console.log('Détails des erreurs de validation :', err.error.errors);
            const errorMessages = Object.values(err.error.errors).flat().join('\n');
            alert(`Erreur de validation :\n${errorMessages}`);
          } else {
            alert('Une erreur inattendue est survenue. Veuillez réessayer.');
          }
        }
      });
    }
  }
}
