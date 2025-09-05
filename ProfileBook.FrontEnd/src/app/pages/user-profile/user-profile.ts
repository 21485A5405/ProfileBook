import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, RouterModule } from '@angular/router';
import { UserService } from '../../services/user';
import { Auth } from '../../services/auth';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-profile',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile implements OnInit {
  user: User | null = null;
  isOwnProfile = false;
  errorMessage = '';

  constructor(
    private route: ActivatedRoute,
    private userService: UserService,
    private auth: Auth,
  ) {}

  ngOnInit(): void {
    this.loadUserProfile();
  }

  loadUserProfile(): void {
    const currentUser = this.auth.getCurrentUser();
    
    // If no route param, show current user profile
    if (!this.route.snapshot.params['id'] && currentUser) {
      this.user = currentUser;
      this.isOwnProfile = true;
      return;
    }

    // For now, just show current user since backend doesn't have getUserProfile endpoint
    if (currentUser) {
      this.user = currentUser;
      this.isOwnProfile = true;
    } else {
      this.errorMessage = 'Please log in to view profiles.';
    }
  }

  // Note: Follow/unfollow functionality requires backend endpoints:
  // GET /api/Users/{id} - Get user profile
  // POST /api/Users/{id}/follow - Follow user  
  // DELETE /api/Users/{id}/follow - Unfollow user
  // GET /api/Users/{id}/followers - Get followers
  // GET /api/Users/{id}/following - Get following
}