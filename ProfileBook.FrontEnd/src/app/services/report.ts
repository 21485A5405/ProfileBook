import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class ReportService {
  private apiUrl = `${environment.apiUrl}/Reports`;

  constructor(private http: HttpClient) { }

  // Create a report
  createReport(reportedUserId: number, reason: string): Observable<any> {
    return this.http.post(this.apiUrl, {
      ReportedUserId: reportedUserId,
      Reason: reason
    });
  }

  // Get all reports (Admin only)
  getAllReports(): Observable<any[]> {
    return this.http.get<any[]>(this.apiUrl);
  }
}