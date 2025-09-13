import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { CartItem } from './cart'; 

// Interface pour le format des données envoyées à l'API
interface OrderPayload {
  products: {
    product_id: number;
    quantity: number;
  }[];
}

@Injectable({
  providedIn: 'root'
} )
export class OrderService {
  // L'URL de base de votre API Laravel
  private apiUrl = 'http://localhost:8000/api/orders'; // Adaptez si nécessaire

  constructor(private http: HttpClient ) { }

  /**
   * Crée une nouvelle commande en envoyant les articles du panier au backend.
   * @param items Les articles du panier à commander.
   * @returns Un Observable avec la réponse du backend.
   */
  createOrder(items: CartItem[]): Observable<any> {
    // 1. Transformer les données du panier au format attendu par l'API
    const payload: OrderPayload = {
      products: items.map(item => ({
        product_id: item.product.id,
        quantity: item.quantity
      }))
    };

    // 2. Envoyer la requête POST à l'API
    return this.http.post(this.apiUrl, payload );
  }
}
