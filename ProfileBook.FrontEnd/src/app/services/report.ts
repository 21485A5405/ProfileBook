import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Report } from '../models/report';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private apiUrl = 'https://localhost:5178/api/Reports';

  constructor(private http: HttpClient) { }

 // Perfect match with your backend!
  reportUser(reportData: { reportedUserId: number; reason: string }): Observable<any> {
    return this.http.post(this.apiUrl, reportData);
  }

  getAllReports(): Observable<Report[]> {
    return this.http.get<Report[]>(this.apiUrl);
  }

  // You might need to add these if your backend supports them
  getReportById(reportId: number): Observable<Report> {
    return this.http.get<Report>(`${this.apiUrl}/${reportId}`);
  }

  updateReportStatus(reportId: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${reportId}`, { status });
  }

  deleteReport(reportId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${reportId}`);
  }
}