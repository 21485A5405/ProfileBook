import { Component ,OnInit} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute,RouterModule } from '@angular/router';
import { UserService } from '../../services/user';
import { Auth } from '../../services/auth';
import { User } from '../../models/user';

@Component({
  selector: 'app-user-profile',
  standalone:true,
  imports: [CommonModule,RouterModule],
  templateUrl: './user-profile.html',
  styleUrl: './user-profile.css'
})
export class UserProfile implements OnInit {
  user: User | null = null;
  isOwnProfile = false;
  isFollowing = false;
  followersCount = 0;
  followingCount = 0;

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
    const userId = this.route.snapshot.params['id'] || currentUser?.userId;

    if (userId) {
      this.userService.getUserProfile(userId).subscribe({
        next: (user) => {
          this.user = user;
          this.isOwnProfile = currentUser?.userId === user.userId;
          this.checkFollowStatus(userId);
          this.loadFollowCounts(userId);
        },
        error: (error) => {
          console.error('Error loading user profile:', error);
        }
      });
    }
  }

  checkFollowStatus(userId: number): void {
    const currentUser = this.auth.getCurrentUser();
    if (currentUser && currentUser.userId !== userId) {
      this.userService.getUserFollowing(currentUser.userId).subscribe({
        next: (following) => {
          this.isFollowing = following.some(u => u.userId === userId);
        }
      });
    }
  }

  loadFollowCounts(userId: number): void {
    this.userService.getUserFollowers(userId).subscribe({
      next: (followers) => {
        this.followersCount = followers.length;
      }
    });

    this.userService.getUserFollowing(userId).subscribe({
      next: (following) => {
        this.followingCount = following.length;
      }
    });
  }

  toggleFollow(): void {
    if (!this.user) return;
    const currentUser = this.auth.getCurrentUser();
    if (!currentUser) return;

    if (this.isFollowing) {
      this.userService.unfollowUser(currentUser.userId, this.user.userId).subscribe({
        next: () => {
          this.isFollowing = false;
          this.followersCount--;
        }
      });
    } else {
      this.userService.followUser(currentUser.userId, this.user.userId).subscribe({
        next: () => {
          this.isFollowing = true;
          this.followersCount++;
        }
      });
    }
  }
}