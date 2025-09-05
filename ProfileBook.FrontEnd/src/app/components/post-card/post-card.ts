import { Component,Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Post } from '../../models/post';
import { PostService } from '../../services/post';
@Component({
  selector: 'app-post-card',
  standalone:true,
  imports: [CommonModule,FormsModule],
  templateUrl: './post-card.html',
  styleUrl: './post-card.css'
})
export class PostCard {
@Input() post!: Post; // Add this line - this defines the input property
  showComments = false;
  newComment = '';

  constructor(private postService: PostService) {}

  onLike(): void {
    this.postService.likePost(this.post.postId).subscribe({
      next: () => {
        this.post.isLiked = !this.post.isLiked;
        this.post.likes += this.post.isLiked ? 1 : -1;
      },
      error: (error) => console.error('Like error:', error)
    });
  }

  toggleComments(): void {
    this.showComments = !this.showComments;
    if (this.showComments && this.post.comments.length === 0) {
      this.loadComments();
    }
  }

  loadComments(): void {
    this.postService.getPostComments(this.post.postId).subscribe({
      next: (comments) => {
        this.post.comments = comments;
      },
      error: (error) => console.error('Error loading comments:', error)
    });
  }

  addComment(): void {
    if (!this.newComment.trim()) return;

    this.postService.addComment(this.post.postId, this.newComment).subscribe({
      next: (newComment) => {
        this.post.comments.push(newComment);
        this.newComment = '';
      },
      error: (error) => console.error('Error adding comment:', error)
    });
  }
}
