import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';
import { User } from '../../models/user';


@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './register.html',
  styleUrl: './register.css'
})
export class Register {
  user: User = {
    userId: 0,
    username: '',
    email: '',
    password: '',
    role: 'User',
    profileImage: null
  };
  confirmPassword = '';
  errorMessage = '';
  successMessage = '';

  constructor(private auth: Auth, private router: Router) {}

  onSubmit(): void {
  if (this.user.password !== this.confirmPassword) {
    this.errorMessage = 'Passwords do not match!';
    return;
  }

  console.log('Sending registration data:', this.user); // ADD THIS

  this.auth.register(this.user).subscribe({
    next: (response) => {
      console.log('Registration successful:', response); // ADD THIS
      this.successMessage = 'Registration successful! Please login.';
      setTimeout(() => this.router.navigate(['/login']), 2000);
    },
    error: (error) => {
      console.error('Registration error details:', error); // ADD THIS
      this.errorMessage = 'Registration failed. Please try again.';
    }
  });
}
}