import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';  
import { Observable, tap } from 'rxjs';  
import { User } from '../models/user';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class Auth {
  private apiUrl = `${environment.apiUrl}/Users`;

  constructor(private http: HttpClient) { }

  login(credentials: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, {
      Username: credentials.username,
      Password: credentials.password
    }).pipe(
      tap((response: any) => {
        if (response.token && response.user) {
          localStorage.setItem('userToken', response.token);
          localStorage.setItem('currentUser', JSON.stringify(response.user));
        }
      })
    );
  }

  register(user: { username: string; password: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/register`, {
      Username: user.username,
      Password: user.password
    });
  }

  isLoggedIn(): boolean {
    return !!localStorage.getItem('userToken');
  }

  logout(): void {
    localStorage.removeItem('userToken');
    localStorage.removeItem('currentUser');
  }

  getCurrentUser(): User | null {
    const userStr = localStorage.getItem('currentUser');
    return userStr ? JSON.parse(userStr) : null;
  }

  getToken(): string | null {
    return localStorage.getItem('userToken');
  }

  isAdmin(): boolean {
    const user = this.getCurrentUser();
    return user ? user.role === 'Admin' : false;
  }
}
