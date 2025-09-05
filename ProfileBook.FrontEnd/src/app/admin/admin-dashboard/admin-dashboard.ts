import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Admin } from '../../services/admin';

@Component({
  selector: 'app-admin-dashboard',
  standalone:true,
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
    // You'll need to implement these methods in your AdminService
    this.admin.getUsers().subscribe(users => {
      this.stats.totalUsers = users.length;
    });

    this.admin.getPendingPosts().subscribe(posts => {
      this.stats.pendingPosts = posts.length;
    });

    this.admin.getReportedUsers().subscribe(reports => {
      this.stats.reportedUsers = reports.length;
    });
  }
}
