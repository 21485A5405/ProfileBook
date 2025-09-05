export interface User {
  userId: number;
  username: string;
  email: string;
  password?: string;
  role: string;
  profileImage: string | null;
}