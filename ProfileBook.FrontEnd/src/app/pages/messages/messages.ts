import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { MessageService } from '../../services/message';
import { Auth } from '../../services/auth';
import { Message } from '../../models/message';

@Component({
  selector: 'app-messages',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './messages.html',
  styleUrl: './messages.css'
})
export class Messages implements OnInit {
  selectedUserId: number | null = null;
  messages: Message[] = [];
  newMessage = '';
  currentUser: any = null;
  errorMessage = '';

  constructor(
    private messageService: MessageService,
    private auth: Auth
  ) {}

  ngOnInit(): void {
    this.currentUser = this.auth.getCurrentUser();
    this.errorMessage = 'To start messaging, you need to select a user from search or user profile.';
  }

  // Method to load messages with a specific user (called from other components)
  loadMessages(otherUserId: number): void {
    this.selectedUserId = otherUserId;
    this.messageService.getMessageThread(otherUserId).subscribe({
      next: (messages) => {
        this.messages = messages;
        this.errorMessage = '';
      },
      error: (error) => {
        console.error('Error loading messages:', error);
        this.errorMessage = 'Error loading messages.';
      }
    });
  }

  sendMessage(): void {
    if (!this.newMessage.trim() || !this.selectedUserId || !this.currentUser) return;

    this.messageService.sendMessage(this.selectedUserId, this.newMessage).subscribe({
      next: () => {
        this.newMessage = '';
        this.loadMessages(this.selectedUserId!);
      },
      error: (error) => {
        console.error('Error sending message:', error);
      }
    });
  }
}
