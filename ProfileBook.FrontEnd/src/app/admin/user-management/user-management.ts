import { Component} from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Admin } from '../../services/admin';
import { User } from '../../models/user';
import { OnInit } from '@angular/core';
@Component({
  selector: 'app-user-management',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './user-management.html',
  styleUrl: './user-management.css'
})
export class UserManagement implements OnInit {
  users: User[] = [];
  isLoading = true;

  constructor(private admin: Admin) {}

  ngOnInit(): void {
    this.loadUsers();
  }

  loadUsers(): void {
    this.admin.getUsers().subscribe({
      next: (users) => {
        this.users = users;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading users:', error);
        this.isLoading = false;
      }
    });
  }

  // suspendUser(userId: number): void {
  //   if (confirm('Are you sure you want to suspend this user?')) {
  //     this.admin.suspendUser(userId, 'Violation of terms').subscribe({
  //       next: () => {
  //         this.loadUsers();
  //       },
  //       error: (error) => {
  //         console.error('Error suspending user:', error);
  //       }
  //     });
  //   }
  // }

  deleteUser(userId: number): void {
    if (confirm('Are you sure you want to delete this user? This action cannot be undone.')) {
      this.admin.deleteUser(userId).subscribe({
        next: () => {
          this.loadUsers();
        },
        error: (error) => {
          console.error('Error deleting user:', error);
        }
      });
    }
  }
}