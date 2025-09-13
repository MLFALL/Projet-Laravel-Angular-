// DANS : src/app/services/account.service.ts

import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http'; // <-- Décommentez
import { Observable } from 'rxjs';
import { Commande } from '../models/commande';

@Injectable({
  providedIn: 'root'
} )
export class AccountService {
  private apiUrl = 'http://127.0.0.1:8000/api/account';

  // Remettez le constructeur d'origine
  constructor(private http: HttpClient ) { }

  // Récupère l'historique des commandes de l'utilisateur connecté
  getOrderHistory(): Observable<Commande[]> {
    // Remettez l'appel HTTP d'origine
    return this.http.get<Commande[]>(`${this.apiUrl}/orders` );
  }
}
