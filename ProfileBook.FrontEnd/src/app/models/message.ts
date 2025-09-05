export interface Message {
  messageId: number;
  senderId: number;
  receiverId: number;
  messageContent: string;
  timeStamp: string;
}

export interface MessageCreateDto {
  ReceiverId: number;
  MessageContent: string;
}