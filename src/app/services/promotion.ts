import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Promotion } from '../models/promotion';

@Injectable({
  providedIn: 'root'
})

export class PromotionService {
  private baseUrl = 'http://127.0.0.1:8000/api/admin';

  constructor(private http: HttpClient ) { }

  getPromotions(): Observable<Promotion[]> {
    return this.http.get<Promotion[]>(`${this.baseUrl}/promotions` );
  }

  addPromotion(promotionData: any): Observable<Promotion> {
    return this.http.post<Promotion>(`${this.baseUrl}/promotions`, promotionData );
  }

  deletePromotion(id: number): Observable<void> {
  return this.http.delete<void>(`${this.baseUrl}/promotions/${id}` );
}

getPromotionById(id: number): Observable<Promotion> {
  return this.http.get<Promotion>(`${this.baseUrl}/promotions/${id}` );
}

updatePromotion(id: number, promotionData: any): Observable<Promotion> {
  return this.http.put<Promotion>(`${this.baseUrl}/promotions/${id}`, promotionData );
}

  
  // ... (on ajoutera update plus tard)
}

