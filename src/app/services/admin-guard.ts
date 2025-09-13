import { inject } from '@angular/core';
import { CanActivateFn, Router } from '@angular/router';


export const adminGuard: CanActivateFn = (route, state) => {
  const router = inject(Router);

  // 1. Vérifier si un utilisateur est stocké dans le Local Storage
  const userString = localStorage.getItem('user');
  if (!userString) {
    // Si non, l'utilisateur n'est même pas connecté -> redirection vers login
    router.navigate(['/login']);
    return false;
  }

  // 2. Si un utilisateur est stocké, vérifier son rôle
  const user = JSON.parse(userString);
  if (user && user.role === 'admin') {
    // C'est un admin, on autorise l'accès !
    return true;
  }

  // 3. Si ce n'est pas un admin, on bloque et on redirige
  alert("Accès refusé. Cette zone est réservée aux administrateurs.");
  router.navigate(['/dashboard']); // On le renvoie vers son dashboard de base
  return false;
};
