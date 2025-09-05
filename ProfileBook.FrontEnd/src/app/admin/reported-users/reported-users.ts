import { Component,OnInit } from '@angular/core';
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

  resolveReport(reportId: number, action: string): void {
    this.admin.resolveReport(reportId, action).subscribe({
      next: () => {
        this.reports = this.reports.filter(report => report.reportId !== reportId);
      },
      error: (error) => {
        console.error('Error resolving report:', error);
      }
    });
  }
}