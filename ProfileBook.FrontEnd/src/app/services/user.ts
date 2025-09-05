import { Injectable } from '@angular/core';
import { HttpClient  } from '@angular/common/http';
import { Observable } from 'rxjs';  
import { User } from '../models/user';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class UserService {
  private apiUrl = 'https://localhost:5178/api/Users';

  constructor(private http: HttpClient) { }

  getUserProfile(userId: number): Observable<User> {
    // You might need to adjust this based on your actual endpoint
    return this.http.get<User>(`${this.apiUrl}/${userId}`);
  }

  updateUserProfile(userId: number, userData: any): Observable<any> {
    // Adjust based on your API
    return this.http.put(`${this.apiUrl}/${userId}`, userData);
  }

  searchUsers(query: string): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/search?query=${query}`);
  }

  getAllUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/all`);
  }

  updateUserRole(userId: number, role: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${userId}/role`, { role });
  }

  deleteUser(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${userId}`);
  }

  uploadProfileImage(userId: number, image: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', image);
    return this.http.post(`${this.apiUrl}/upload-profile`, formData);
  }

  followUser(userId: number, targetUserId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${targetUserId}/follow`, {});
  }

  unfollowUser(userId: number, targetUserId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${targetUserId}/follow`);
  }

  getUserFollowers(userId: number): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/${userId}/followers`);
  }

  getUserFollowing(userId: number): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/${userId}/following`);
  }


}
