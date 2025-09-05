import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class CommentService {
  private apiUrl = `${environment.apiUrl}/Comments`;

  constructor(private http: HttpClient) { }

  // Create a new comment
  createComment(postId: number, content: string): Observable<any> {
    return this.http.post(this.apiUrl, {
      PostId: postId,
      Content: content
    });
  }

  // Get comments for a post
  getPostComments(postId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/post/${postId}`);
  }

  // Delete a comment
  deleteComment(commentId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${commentId}`);
  }
}