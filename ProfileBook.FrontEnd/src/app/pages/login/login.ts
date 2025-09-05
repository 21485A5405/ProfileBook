import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Auth } from '../../services/auth';


@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './login.html',
  styleUrl: './login.css'
})
export class Login {
credentials = { username: '', password: '' };
  errorMessage = '';

  constructor(private auth: Auth, private router: Router) {}

  onSubmit(): void {
    this.auth.login(this.credentials).subscribe({
      next: () => {
        this.router.navigate(['/posts']);
      },
      error: (error) => {
        this.errorMessage = 'Login failed. Please check your credentials.';
        console.error(error);
      }
    });
  }
}