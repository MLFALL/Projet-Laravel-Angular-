import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Commande } from '../models/commande';

@Injectable({
  providedIn: 'root'
})

export class CommandeService {
  private baseUrl = 'http://127.0.0.1:8000/api/orders'; // On cible directement les routes admin
 private employeeBaseUrl = 'http://127.0.0.1:8000/api/employee';

  constructor(private http: HttpClient ) { }

  // Récupérer toutes les commandes
   getCommandes(): Observable<Commande[]> {
    // --- CORRECTION ---
    // On appelle simplement l'URL de base, qui correspond à la méthode index() de Laravel
    return this.http.get<Commande[]>(this.baseUrl );
  }
 getCommandeById(id: number): Observable<any> {
    return this.http.get<any>(`${this.baseUrl}/${id}` );
  }
  updateStatusCommande(id: number, statut: string): Observable<any> {
    // L'URL doit être construite à partir de 'employeeBaseUrl' SEULEMENT
    return this.http.patch(`${this.employeeBaseUrl}/commandes/${id}/statut`, { statut } );
  }

 getLivraisons(): Observable<Commande[]> {
    // ASSUREZ-VOUS QUE CETTE LIGNE UTILISE BIEN 'employeeBaseUrl'
    return this.http.get<Commande[]>(`${this.employeeBaseUrl}/livraisons` );
  }

  // ... (on ajoutera getById, update, etc. plus tard)
}
