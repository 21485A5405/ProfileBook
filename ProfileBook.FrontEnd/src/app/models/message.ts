export interface Message {
  messageId: number;
  senderId: number;
  receiverId: number;
  senderName?: string;
  receiverName?: string;
  messageContent: string;
  timestamp: string;
}