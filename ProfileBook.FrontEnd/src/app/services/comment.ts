import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { Comment } from '../models/post';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class CommentService {
  private apiUrl = 'https://localhost:5178/api/Comments';

  constructor(private http: HttpClient) { }

  getPostComments(postId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.apiUrl}/post/${postId}`);
  }

  addComment(postId: number, content: string): Observable<Comment> {
    return this.http.post<Comment>(this.apiUrl, {
      postId: postId,
      content: content
    });
  }

  deleteComment(commentId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${commentId}`);
  }
}