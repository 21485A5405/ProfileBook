import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Admin } from '../../services/admin';
import { Group } from '../../models/group';
  
@Component({
  selector: 'app-group-management',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './group-management.html',
  styleUrl: './group-management.css'
})
export class GroupManagement implements OnInit {
  groups: Group[] = [];
  newGroupName = '';
  isLoading = true;

  constructor(private admin: Admin) {}

  ngOnInit(): void {
    this.loadGroups();
  }

  loadGroups(): void {
    this.admin.getGroups().subscribe({
      next: (groups) => {
        this.groups = groups;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading groups:', error);
        this.isLoading = false;
      }
    });
  }

  createGroup(): void {
    if (!this.newGroupName.trim()) return;

    this.admin.createGroup(this.newGroupName).subscribe({
      next: () => {
        this.newGroupName = '';
        this.loadGroups();
      },
      error: (error) => {
        console.error('Error creating group:', error);
      }
    });
  }

  addMemberToGroup(groupId: number, userId: number): void {
    this.admin.addMemberToGroup(groupId, userId).subscribe({
      next: () => {
        this.loadGroups();
      },
      error: (error) => {
        console.error('Error adding member to group:', error);
      }
    });
  }

  // Note: Backend doesn't have delete group endpoint
  // deleteGroup(groupId: number): void {
  //   if (confirm('Are you sure you want to delete this group?')) {
  //     // Would need backend endpoint: DELETE /api/Groups/{id}
  //   }
  // }
}