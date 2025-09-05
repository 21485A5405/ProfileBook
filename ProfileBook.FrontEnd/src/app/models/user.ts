export interface User {
  userId: number;
  username: string;
  role: string;
  profileImage?: string;
  postCount?: number;
  joinedDate?: string;
  createdAt?: string;
}

// DTOs for API requests
export interface LoginDto {
  Username: string;
  Password: string;
}

export interface RegistrationDto {
  Username: string;
  Password: string;
}