import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router, RouterModule } from '@angular/router';
import { UserService } from '../../services/user';
import { Auth } from '../../services/auth';
import { User } from '../../models/user';

@Component({
  selector: 'app-edit-profile',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './edit-profile.html',
  styleUrl: './edit-profile.css'
})
export class EditProfile implements OnInit {
  user: User = {
    userId: 0,
    username: '',
    role: 'User'
  };
  selectedFile: File | null = null;
  previewImage: string | null = null;
  isSubmitting = false;
  message = '';

  constructor(
    private userService: UserService,
    private auth: Auth,
    private router: Router
  ) {}

  ngOnInit(): void {
    const currentUser = this.auth.getCurrentUser();
    if (currentUser) {
      this.user = { ...currentUser };
      this.previewImage = currentUser.profileImage || null;
    }
  }

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0] as File;
    if (this.selectedFile) {
      const reader = new FileReader();
      reader.onload = () => {
        this.previewImage = reader.result as string;
      };
      reader.readAsDataURL(this.selectedFile);
    }
  }

  onSubmit(): void {
    if (!this.user.username) {
      this.message = 'Please fill in all required fields.';
      return;
    }

    this.isSubmitting = true;
    this.message = 'Updating profile...';

    // Only upload profile image for now since backend doesn't have user profile update endpoint
    if (this.selectedFile) {
      this.userService.uploadProfileImage(this.selectedFile).subscribe({
        next: (response) => {
          this.message = 'Profile image updated successfully!';
          this.isSubmitting = false;
          
          // Update the user in local storage
          const updatedUser = { ...this.user, profileImage: response.profileImage };
          localStorage.setItem('currentUser', JSON.stringify(updatedUser));
          
          setTimeout(() => this.router.navigate(['/user-profile']), 1500);
        },
        error: (error) => {
          this.message = 'Error updating profile image. Please try again.';
          this.isSubmitting = false;
          console.error(error);
        }
      });
    } else {
      this.message = 'No changes to save. Backend doesn\'t support username updates yet.';
      this.isSubmitting = false;
    }
  }

  onCancel(): void {
    this.router.navigate(['/user-profile']);
  }
}