export interface Post {
  postId: number;
  userId: number;
  username?: string;
  profileImage?: string;
  content: string;
  postImage: string | null;
  status: string;
  likes: number;
  isLiked?: boolean;
  comments: Comment[];
  createdDate: string;
}

export interface Comment {
  commentId: number;
  postId: number;
  userId: number;
  username: string;
  profileImage?: string;
  content: string;
  createdDate: string;
}