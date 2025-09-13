import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Product } from '../models/product';
import { Category } from '../models/category';

@Injectable({
  providedIn: 'root'
})

export class ProductService {
  deletePack(id: number) {
    throw new Error('Method not implemented.');
  }
  private baseUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient ) { }

  // --- Produits ---
  getProducts(): Observable<Product[]> {
    return this.http.get<Product[]>(`${this.baseUrl}/products` );
  }
   addProduct(productData: FormData): Observable<Product> {
    // On envoie directement l'objet FormData.
    // Angular est assez intelligent pour définir le bon Content-Type (multipart/form-data).
    return this.http.post<Product>(`${this.baseUrl}/products`, productData );
  }

  updateProduct(id: number, productData: FormData): Observable<Product> {
  // On utilise POST car PUT avec FormData est mal géré par les navigateurs/PHP
  // Laravel lira le champ _method: 'PUT' et comprendra que c'est une mise à jour.
  return this.http.post<Product>(`${this.baseUrl}/products/${id}`, productData );
}
  getProductById(id: number): Observable<Product> {
  return this.http.get<Product>(`${this.baseUrl}/products/${id}` );
}
  deleteProduct(id: number): Observable<void> {
  return this.http.delete<void>(`${this.baseUrl}/products/${id}` );
}

  // --- Catégories ---
  getCategories(): Observable<Category[]> {
    return this.http.get<Category[]>(`${this.baseUrl}/categories` );
  }
}
