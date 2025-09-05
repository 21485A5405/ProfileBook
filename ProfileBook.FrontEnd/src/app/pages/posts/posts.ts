import { Component,OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { PostService } from '../../services/post';
import { Post } from '../../models/post';
import { PostCard } from '../../components/post-card/post-card';
import { AddPost } from '../add-post/add-post';

@Component({
  selector: 'app-posts',
  standalone:true,
  imports: [CommonModule,PostCard,AddPost],
  templateUrl: './posts.html',
  styleUrl: './posts.css'
})
export class Posts implements OnInit {
  posts: Post[] = [];
  isLoading = true;
  errorMessage = '';

  constructor(private postService: PostService) {}

  ngOnInit(): void {
    this.loadPosts();
  }

  loadPosts(): void {
    this.postService.getPosts().subscribe({
      next: (data: Post[]) => {
        this.posts = data;
        this.isLoading = false;
      },
      error: (error) => {
        this.errorMessage = 'Failed to load posts.';
        this.isLoading = false;
        console.error(error);
      }
    });
  }

  onPostAdded(): void {
    this.loadPosts(); // Refresh posts after new post is added
  }
}
