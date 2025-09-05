import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { UserService } from '../../services/user';
import { User } from '../../models/user';
@Component({
  selector: 'app-user-search',
  standalone:true,
  imports: [CommonModule,FormsModule,RouterModule],
  templateUrl: './user-search.html',
  styleUrl: './user-search.css'
})
export class UserSearch {
  searchQuery = '';
  searchResults: User[] = [];
  isLoading = false;
  errorMessage = '';

  constructor(private userService: UserService) {}

  onSearch(): void {
    if (!this.searchQuery.trim()) {
      this.searchResults = [];
      return;
    }

    this.isLoading = true;
    this.errorMessage = '';
    this.userService.searchUsers(this.searchQuery).subscribe({
      next: (users) => {
        this.searchResults = users;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Error fetching search results';
        this.isLoading = false;
      }
    });
  }

  clearSearch(): void {
    this.searchQuery = '';
    this.searchResults = [];
  }
}
