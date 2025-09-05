import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private apiUrl = `${environment.apiUrl}/Messages`;

  constructor(private http: HttpClient) { }

  // Send a message
  sendMessage(receiverId: number, messageContent: string): Observable<any> {
    return this.http.post(this.apiUrl, {
      ReceiverId: receiverId,
      MessageContent: messageContent
    });
  }

  // Get message thread with another user
  getMessageThread(otherUserId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/${otherUserId}`);
  }
}
