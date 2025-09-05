import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';  
import { Observable } from 'rxjs';
import { Post, Comment } from '../models/post';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class PostService {
  private apiUrl = `${environment.apiUrl}/Posts`;

  constructor(private http: HttpClient) { }

  // Get approved posts (public endpoint)
  getPosts(query?: string): Observable<any[]> {
    const url = query ? `${this.apiUrl}?q=${query}` : this.apiUrl;
    return this.http.get<any[]>(url);
  }

  // Create new post (requires auth)
  createPost(content: string): Observable<any> {
    return this.http.post(this.apiUrl, { Content: content });
  }

  // Upload image for post
  uploadPostImage(postId: number, file: File): Observable<any> {
    const formData = new FormData();
    formData.append('file', file);
    return this.http.post(`${this.apiUrl}/${postId}/upload-image`, formData);
  }

  // Admin endpoints
  updatePostStatus(postId: number, status: string): Observable<any> {
    return this.http.put(`${this.apiUrl}/${postId}/status`, { Status: status });
  }
}
