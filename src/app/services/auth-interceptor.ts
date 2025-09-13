// DANS auth.interceptor.ts

import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { AuthService } from './auth';


export const authInterceptor: HttpInterceptorFn = (req, next ) => {
  console.log('%c--- Intercepteur Activé ---', 'color: orange; font-weight: bold;');
  console.log('Requête sortante pour :', req.url);

  const authService = inject(AuthService);
  const authToken = authService.getToken();

  // On logue le token qu'on a trouvé
  console.log('Token trouvé dans le localStorage :', authToken);

  if (authToken) {
    console.log('%cToken trouvé. Ajout de l\'en-tête Authorization.', 'color: green;');
    const authReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${authToken}`
      }
    });
    return next(authReq);
  } else {
    console.log('%cPas de token trouvé. La requête part sans authentification.', 'color: red;');
    return next(req);
  }
};
