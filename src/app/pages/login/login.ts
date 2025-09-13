import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormBuilder, FormGroup, Validators } from '@angular/forms';

import { Router, RouterLink } from '@angular/router'; 
import { AuthService } from '../../services/auth';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './login.html',
  styleUrl: './login.scss'
})

export class LoginComponent {
  loginForm: FormGroup;

  constructor(
    private fb: FormBuilder,
    private authService: AuthService,
    private router: Router
  ) {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required, Validators.email]],
      password: ['', Validators.required]
    });
  }

  onSubmit() {
   const userRole = this.authService.getUserRole();
    if (this.loginForm.valid) {
    this.authService.login(this.loginForm.value).subscribe({
      next: (response) => {
         console.log('%cRéponse de l\'API /login :', 'color: blue; font-weight: bold;', response);
    
    this.authService.setSession(response);
    
    const userRole = this.authService.getUserRole();
        console.log('Connexion réussie !', response);
        
        // Étape 1 : On stocke les informations de session
        this.authService.setSession(response);

        // --- NOUVELLE LOGIQUE DE REDIRECTION (PLUS ROBUSTE) ---
        
        // Étape 2 : On récupère l'utilisateur fraîchement stocké
        const userString = localStorage.getItem('user');
        if (userString) {
          const user = JSON.parse(userString);
          // Étape 3 : On vérifie le rôle de l'utilisateur stocké
           if (userRole === 'admin') {
             this.router.navigate(['/admin']);
            } else if (userRole === 'employe') { // <-- LA LIGNE À AJOUTER/MODIFIER
             this.router.navigate(['/employee/dashboard']);
           } else {
           this.router.navigate(['/']); // Pour les clients
              }
        } else {
          // Cas de secours : si l'utilisateur n'a pas été stocké, on redirige vers le dashboard par défaut
          console.error("Impossible de récupérer l'utilisateur depuis le localStorage après connexion.");
          this.router.navigate(['/dashboard']);
        }
        // ----------------------------------------------------

      },
      error: (error) => {
        console.error('Erreur de connexion', error);
        alert('Email ou mot de passe incorrect.');
      }
    });
    }
  }
}
