import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class LikeService {
  private apiUrl = `${environment.apiUrl}/Likes`;

  constructor(private http: HttpClient) { }

  // Like a post
  likePost(postId: number): Observable<any> {
    return this.http.post(this.apiUrl, {
      PostId: postId
    });
  }

  // Unlike a post
  unlikePost(postId: number): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${postId}`);
  }

  // Get post likes
  getPostLikes(postId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/post/${postId}`);
  }
} 