import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Admin } from '../../services/admin';
import { Report } from '../../models/report';

@Component({
  selector: 'app-reported-users',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './reported-users.html',
  styleUrl: './reported-users.css'
})
export class ReportedUsers implements OnInit {
  reports: Report[] = [];
  isLoading = true;

  constructor(private admin: Admin) {}

  ngOnInit(): void {
    this.loadReports();
  }

  loadReports(): void {
    this.admin.getReportedUsers().subscribe({
      next: (reports) => {
        this.reports = reports;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading reports:', error);
        this.isLoading = false;
      }
    });
  }

  // Note: Backend doesn't have resolve report endpoint
  // This would need to be added to the backend Reports controller
  resolveReport(reportId: number, action: string): void {
    console.log(`Would resolve report ${reportId} with action: ${action}`);
    alert('Resolve report functionality requires backend endpoint: PUT /api/Reports/{id}/resolve');
    
    // TODO: Once backend adds the resolve endpoint, use:
    // this.admin.resolveReport(reportId, action).subscribe({...});
  }
}