export interface Post {
  postId: number;
  content: string;
  postImage?: string;
  createdAt: string;
  user: string; // Username from backend response
  likeCount: number;
  commentCount: number;
  isLikedByCurrentUser: boolean;
  status?: string;
}

export interface Comment {
  id: number;
  postId: number;
  userId: number;
  username: string;
  content: string;
  createdAt: string;
}

// DTOs for API requests
export interface PostCreateDto {
  Content: string;
}

export interface CommentCreateDto {
  PostId: number;
  Content: string;
}