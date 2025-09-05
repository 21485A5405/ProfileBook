import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Group } from '../models/group';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class GroupService {
  private apiUrl = 'https://localhost:5178/api/Groups';

  constructor(private http: HttpClient) { }

  // Perfect match with your backend!
  getGroups(): Observable<Group[]> {
    return this.http.get<Group[]>(this.apiUrl);
  }

  createGroup(group: { groupName: string }): Observable<Group> {
    return this.http.post<Group>(this.apiUrl, group);
  }

  addMemberToGroup(groupId: number, userId: number): Observable<any> {
    return this.http.post(`${this.apiUrl}/${groupId}/members/${userId}`, {});
  }

  removeMemberFromGroup(groupId: number, userId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${groupId}/members/${userId}`);
  }
}