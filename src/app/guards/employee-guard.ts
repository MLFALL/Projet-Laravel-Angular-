import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';
import { AuthService } from '../services/auth';

export const EmployeeGuard: CanActivateFn = (route, state) => {
  const authService = inject(AuthService);
  const router = inject(Router);
  const userRole = authService.getUserRole();

  if (authService.isLoggedIn() && userRole === 'employe') {
    return true; // L'utilisateur est un employé, on le laisse passer
  } else {
    // Redirige vers la page de login si ce n'est pas un employé
    router.navigate(['/login']);
    return false;
  }
};
