import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';


@Injectable({
  providedIn: 'root'
})

export class UserManagementService {
  private baseUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient ) { }

  getEmployees(): Observable<User[]> {
    // On construit l'URL complète ici
    return this.http.get<User[]>(`${this.baseUrl}/admin/users` );
  }

getEmployeeById(id: number): Observable<User> {
  return this.http.get<User>(`${this.baseUrl}/admin/users/${id}` );
}

  addEmployee(employeeData: any): Observable<User> {
    return this.http.post<User>(`${this.baseUrl}/admin/users`, employeeData );
  }

  updateEmployee(id: number, employeeData: any): Observable<User> {
    return this.http.put<User>(`${this.baseUrl}/admin/users/${id}`, employeeData );
  }

  deleteEmployee(id: number): Observable<void> {
    return this.http.delete<void>(`${this.baseUrl}/admin/users/${id}` );
  }
}
