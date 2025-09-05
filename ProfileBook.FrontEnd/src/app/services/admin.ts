import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { Post } from '../models/post';
import { Report } from '../models/report';
import { Group } from '../models/group';
@Injectable({
  providedIn: 'root'
})
export class Admin {
    private apiUrl = 'https://localhost:5178/api/Admin';
    constructor(private http: HttpClient) { }

  // User Management
  getUsers(): Observable<User[]> {
    return this.http.get<User[]>(`${this.apiUrl}/users`);
  }

  getUserById(userId: number): Observable<User> {
    return this.http.get<User>(`${this.apiUrl}/users/${userId}`);
  }

  createUser(user: User): Observable<User> {
    return this.http.post<User>(`${this.apiUrl}/users`, user);
  }

  updateUser(userId: number, user: User): Observable<any> {
    return this.http.put(`${this.apiUrl}/users/${userId}`, user);
  }

  deleteUser(userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/users/${userId}`);
  }

  // Post Management
  getPendingPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}/posts/pending`);
  }

  approvePost(postId: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/posts/${postId}/approve`, {});
  }

  rejectPost(postId: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/posts/${postId}/reject`, {});
  }

  // Report Management
  getReportedUsers(): Observable<Report[]> {
    return this.http.get<Report[]>(`${this.apiUrl}/reports`);
  }

  resolveReport(reportId: number, action: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/reports/${reportId}/resolve`, { action });
  }

  // Group Management
  getGroups(): Observable<Group[]> {
    return this.http.get<Group[]>(`${this.apiUrl}/groups`);
  }

  createGroup(group: Group): Observable<Group> {
    return this.http.post<Group>(`${this.apiUrl}/groups`, group);
  }
}