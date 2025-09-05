import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';  
import { Observable } from 'rxjs';
import { Post ,Comment } from '../models/post';


@Injectable({
  providedIn: 'root'
})
export class PostService {
  private apiUrl = 'https://localhost:5178/api/Posts';

  constructor(private http: HttpClient) { }

  getPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(this.apiUrl);
  }

  getPendingPosts(): Observable<Post[]> {
    return this.http.get<Post[]>(`${this.apiUrl}/pending`);
  }

  addPost(postData: { content: string; image: File | null }): Observable<any> {
    const jsonData = new FormData();
    jsonData.append('content', postData.content);
    if (postData.image) {
      jsonData.append('image', postData.image);
    }
return this.http.post(this.apiUrl, jsonData, {
      headers: {
        'Content-Type': 'application/json' // Explicitly set JSON content type
      }
    });  }

  approvePost(postId: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${postId}/status`, { status: 'Approved' });
  }

  rejectPost(postId: number): Observable<any> {
    return this.http.put(`${this.apiUrl}/${postId}/status`, { status: 'Rejected' });
  }

  uploadPostImage(postId: number, image: File): Observable<any> {
    const formData = new FormData();
    formData.append('image', image);
    return this.http.post(`${this.apiUrl}/${postId}/upload-image`, formData);
  }

  likePost(postId: number): Observable<any> {
    return this.http.post(`https://localhost:5178/api/Likes`, { postId });
  }

  unlikePost(postId: number): Observable<any> {
    return this.http.delete(`https://localhost:5178/api/Likes/${postId}`);
  }

  getPostLikes(postId: number): Observable<any[]> {
    return this.http.get<any[]>(`https://localhost:5178/api/Likes/post/${postId}`);
  }

  addComment(postId: number, comment: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/${postId}/comments`, { content: comment });
  }

  getPostComments(postId: number): Observable<Comment[]> {
    return this.http.get<Comment[]>(`${this.apiUrl}/${postId}/comments`);
  }
}
