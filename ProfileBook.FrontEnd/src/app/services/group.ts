import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private apiUrl = `${environment.apiUrl}/Groups`;

  constructor(private http: HttpClient) { }

  // Create a group (Admin only)
  createGroup(groupName: string): Observable<any> {
    return this.http.post(this.apiUrl, JSON.stringify(groupName), {
      headers: { 'Content-Type': 'application/json' }
    });
  }

  // Add member to group (Admin only)
  addMember(groupId: number, userId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${groupId}/members/${userId}`, {});
  }

  // Get all groups (Admin only)
  getAllGroups(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}