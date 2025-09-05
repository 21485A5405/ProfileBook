import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Admin } from '../../services/admin';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './admin-dashboard.html',
  styleUrl: './admin-dashboard.css'
})
export class AdminDashboard implements OnInit {
  stats = {
    totalUsers: 0,
    pendingPosts: 0,
    reportedUsers: 0,
    totalPosts: 0
  };

  constructor(private admin: Admin) {}

  ngOnInit(): void {
    this.loadStats();
  }

  loadStats(): void {
    // Load users count
    this.admin.getUsers().subscribe(users => {
      this.stats.totalUsers = users.length;
    });

    // Note: Pending posts requires backend endpoint
    this.stats.pendingPosts = 0; // TODO: Add when backend supports it

    // Load reports count
    this.admin.getReportedUsers().subscribe(reports => {
      this.stats.reportedUsers = reports.length;
    });
  }
}
