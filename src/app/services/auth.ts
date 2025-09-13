// src/app/services/auth.service.ts
import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { BehaviorSubject, Observable, tap } from 'rxjs';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
} )
export class AuthService {
  private baseUrl = 'http://127.0.0.1:8000/api';

  // Sujet pour suivre l'état de connexion en temps réel
  private loggedIn = new BehaviorSubject<boolean>(this.hasToken( ));
  isLoggedIn$ = this.loggedIn.asObservable();

  constructor(private http: HttpClient, private router: Router ) {}

  // --- MÉTHODE À AJOUTER/CORRIGER ---
  // Vérifie de manière synchrone si l'utilisateur est connecté
   public isLoggedIn(): boolean {
    return this.hasToken();
  }

  private hasToken(): boolean {
    return !!localStorage.getItem('auth_token');
  }

  // --- MÉTHODE À AJOUTER ---
  // Récupère le rôle de l'utilisateur depuis le localStorage
  getUserRole(): string | null {
    const userString = localStorage.getItem('user');
    if (userString) {
      const user = JSON.parse(userString);
      return user.role || null;
    }
    return null;
  }

  register(userData: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/register`, userData );
  }

  login(credentials: any): Observable<any> {
    return this.http.post(`${this.baseUrl}/login`, credentials ).pipe(
      tap((response: any) => {
        if (response && response.access_token) {
          this.setSession(response);
        }
      })
    );
  }

  setSession(authResult: any) {
    localStorage.setItem('auth_token', authResult.token);
    localStorage.setItem('user', JSON.stringify(authResult.user));
    this.loggedIn.next(true); // Mettre à jour le statut de connexion
  }

  logout() {
    // On ne se soucie pas de la réponse du serveur pour la déconnexion côté client
    this.clearSessionAndRedirect();
    
    // Optionnel : appeler le serveur pour invalider le token
    // this.http.post(`${this.baseUrl}/logout`, {} ).subscribe({
    //   complete: () => this.clearSessionAndRedirect(),
    //   error: () => this.clearSessionAndRedirect() // On déconnecte même si l'API échoue
    // });
  }

  private clearSessionAndRedirect() {
    localStorage.removeItem('auth_token');
    localStorage.removeItem('user');
    this.loggedIn.next(false); // Mettre à jour le statut de connexion
    this.router.navigate(['/login']);
  }

  getToken(): string | null {
    return localStorage.getItem('auth_token');
  }
}
