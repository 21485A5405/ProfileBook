import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Admin } from '../../services/admin';
import { Post } from '../../models/post';
@Component({
  selector: 'app-post-approval',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './post-approval.html',
  styleUrl: './post-approval.css'
})
export class PostApproval implements OnInit {
  pendingPosts: Post[] = [];
  isLoading = true;

  constructor(private admin: Admin) {}

  ngOnInit(): void {
    this.loadPendingPosts();
  }

  loadPendingPosts(): void {
    this.admin.getPendingPosts().subscribe({
      next: (posts) => {
        this.pendingPosts = posts;
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading pending posts:', error);
        this.isLoading = false;
      }
    });
  }

  approvePost(postId: number): void {
    this.admin.approvePost(postId).subscribe({
      next: () => {
        this.pendingPosts = this.pendingPosts.filter(post => post.postId !== postId);
      },
      error: (error) => {
        console.error('Error approving post:', error);
      }
    });
  }

  rejectPost(postId: number): void {
    this.admin.rejectPost(postId).subscribe({
      next: () => {
        this.pendingPosts = this.pendingPosts.filter(post => post.postId !== postId);
      },
      error: (error) => {
        console.error('Error rejecting post:', error);
      }
    });
  }
}