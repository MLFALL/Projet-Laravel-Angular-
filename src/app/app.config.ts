import { ApplicationConfig } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './services/auth-interceptor';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes ),

    // VÉRIFIEZ CETTE LIGNE
    // Elle doit fournir le HttpClient ET lui dire d'utiliser notre intercepteur.
    provideHttpClient(withInterceptors([authInterceptor]))
  ]
};
