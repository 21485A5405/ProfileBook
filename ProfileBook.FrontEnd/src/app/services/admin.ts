import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { User } from '../models/user';
import { Post } from '../models/post';
import { Report } from '../models/report';
import { Group } from '../models/group';
import { UserService } from './user';
import { PostService } from './post';
import { ReportService } from './report';
import { GroupService } from './group';

@Injectable({
  providedIn: 'root'
})
export class Admin {
  constructor(
    private userService: UserService,
    private postService: PostService,
    private reportService: ReportService,
    private groupService: GroupService
  ) { }

  // User Management - delegate to UserService
  getUsers(): Observable<any[]> {
    return this.userService.getAllUsers();
  }

  updateUser(userId: number, role: string): Observable<any> {
    return this.userService.updateUserRole(userId, role);
  }

  deleteUser(userId: number): Observable<any> {
    return this.userService.deleteUser(userId);
  }

  // Post Management - delegate to PostService
  approvePost(postId: number): Observable<any> {
    return this.postService.updatePostStatus(postId, 'Approved');
  }

  rejectPost(postId: number): Observable<any> {
    return this.postService.updatePostStatus(postId, 'Rejected');
  }

  // Report Management - delegate to ReportService
  getReportedUsers(): Observable<any[]> {
    return this.reportService.getAllReports();
  }

  // Group Management - delegate to GroupService
  getGroups(): Observable<any[]> {
    return this.groupService.getAllGroups();
  }

  createGroup(groupName: string): Observable<any> {
    return this.groupService.createGroup(groupName);
  }

  addMemberToGroup(groupId: number, userId: number): Observable<any> {
    return this.groupService.addMember(groupId, userId);
  }
}