import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Post, Comment } from '../../models/post';
import { LikeService } from '../../services/like';
import { CommentService } from '../../services/comment';

@Component({
  selector: 'app-post-card',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './post-card.html',
  styleUrl: './post-card.css'
})
export class PostCard {
  @Input() post!: Post;
  showComments = false;
  newComment = '';
  comments: Comment[] = [];

  constructor(
    private likeService: LikeService,
    private commentService: CommentService
  ) {}

  onLike(): void {
    if (this.post.isLikedByCurrentUser) {
      this.likeService.unlikePost(this.post.postId).subscribe({
        next: () => {
          this.post.isLikedByCurrentUser = false;
          this.post.likeCount--;
        },
        error: (error) => console.error('Unlike error:', error)
      });
    } else {
      this.likeService.likePost(this.post.postId).subscribe({
        next: () => {
          this.post.isLikedByCurrentUser = true;
          this.post.likeCount++;
        },
        error: (error) => console.error('Like error:', error)
      });
    }
  }

  toggleComments(): void {
    this.showComments = !this.showComments;
    if (this.showComments && this.comments.length === 0) {
      this.loadComments();
    }
  }

  loadComments(): void {
    this.commentService.getPostComments(this.post.postId).subscribe({
      next: (comments) => {
        this.comments = comments;
      },
      error: (error) => console.error('Error loading comments:', error)
    });
  }

  addComment(): void {
    if (!this.newComment.trim()) return;

    this.commentService.createComment(this.post.postId, this.newComment).subscribe({
      next: (newComment) => {
        this.comments.push(newComment);
        this.post.commentCount++;
        this.newComment = '';
      },
      error: (error) => console.error('Error adding comment:', error)
    });
  }

  deleteComment(commentId: number): void {
    this.commentService.deleteComment(commentId).subscribe({
      next: () => {
        this.comments = this.comments.filter(c => c.id !== commentId);
        this.post.commentCount--;
      },
      error: (error) => console.error('Error deleting comment:', error)
    });
  }
}
