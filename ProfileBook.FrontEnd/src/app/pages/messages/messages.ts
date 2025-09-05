import { Component,OnInit,OnDestroy } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessageService } from '../../services/message';
import { Auth } from '../../services/auth';
import { Message } from '../../models/message';

@Component({
  selector: 'app-messages',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css'
})
export class Messages implements OnInit, OnDestroy {
  conversations: any[] = [];
  selectedConversation: any = null;
  messages: Message[] = [];
  newMessage = '';
  currentUser: any = null;

  constructor(
    private messageService: MessageService,
    private auth: Auth
  ) {}

  ngOnInit(): void {
    this.currentUser = this.auth.getCurrentUser();
    this.loadConversations();
  }

  loadConversations(): void {
    this.messageService.getConversationList().subscribe({
      next: (conversations) => {
        this.conversations = conversations;
      },
      error: (error) => {
        console.error('Error loading conversations:', error);
      }
    });
  }

  selectConversation(conversation: any): void {
    this.selectedConversation = conversation;
    this.loadMessages(conversation.userId);
  }

  loadMessages(otherUserId: number): void {
    this.messageService.getMessages(otherUserId).subscribe({
      next: (messages) => {
        this.messages = messages;
      },
      error: (error) => {
        console.error('Error loading messages:', error);
      }
    });
  }

  sendMessage(): void {
    if (!this.newMessage.trim() || !this.selectedConversation || !this.currentUser) return;

    this.messageService.sendMessage({
      receiverId: this.selectedConversation.userId,
      messageContent: this.newMessage
    }).subscribe({
      next: () => {
        this.newMessage = '';
        this.loadMessages(this.selectedConversation.userId);
      },
      error: (error) => {
        console.error('Error sending message:', error);
      }
    });
  }

  ngOnDestroy(): void {
    this.messageService.stopHubConnection();
  }
}
