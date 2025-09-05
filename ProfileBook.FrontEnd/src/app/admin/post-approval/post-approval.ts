import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common'; 
import { Admin } from '../../services/admin';
import { PostService } from '../../services/post';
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
  errorMessage = '';

  constructor(
    private admin: Admin,
    private postService: PostService
  ) {}

  ngOnInit(): void {
    this.loadPendingPosts();
  }

  loadPendingPosts(): void {
    // Since backend doesn't have a pending posts endpoint, show message
    this.isLoading = false;
    this.errorMessage = 'Pending posts feature requires backend endpoint: GET /api/Posts/pending';
    
    // TODO: Once backend adds the pending posts endpoint, use:
    // this.postService.getPendingPosts().subscribe({...});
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