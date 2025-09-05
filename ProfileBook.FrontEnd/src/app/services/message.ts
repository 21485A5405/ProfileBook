import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';  
import { Observable ,Subject} from 'rxjs';
import * as signalR from '@microsoft/signalr';
import { Message } from '../models/message';
import { environment } from '../../environments/environment';
@Injectable({
  providedIn: 'root'
})
export class MessageService {
  private apiUrl = 'https://localhost:5178/api/Messages';
  private hubUrl = 'https://localhost:5178/messageHub';
  private hubConnection!: signalR.HubConnection;
  private messageReceived = new Subject<Message>();

  public messageReceived$ = this.messageReceived.asObservable();

  constructor(private http: HttpClient) {
    this.createHubConnection();
  }

  private createHubConnection() {
    this.hubConnection = new signalR.HubConnectionBuilder()
      .withUrl(this.hubUrl, {
        accessTokenFactory: () => localStorage.getItem('userToken') || ''
      })
      .withAutomaticReconnect()
      .build();

    this.hubConnection.start().catch(err => 
      console.error('Error starting SignalR connection:', err)
    );

    this.hubConnection.on('ReceiveMessage', (message: Message) => {
      this.messageReceived.next(message);
    });
  }

  getMessages(otherUserId: number): Observable<Message[]> {
    return this.http.get<Message[]>(`${this.apiUrl}/${otherUserId}`);
  }

  sendMessage(message: { receiverId: number; messageContent: string }): Observable<any> {
    return this.http.post(this.apiUrl, message);
  }

  getConversationList(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/conversations`);
  }

   async sendMessageRealTime(receiverId: number, content: string) {
    try {
      await this.hubConnection.invoke('SendMessage', receiverId, content);
    } catch (error) {
      console.error('Error sending message:', error);
    }
  }

  stopHubConnection() {
    if (this.hubConnection) {
      this.hubConnection.stop().catch(err => console.log(err));
    }
  }
}
