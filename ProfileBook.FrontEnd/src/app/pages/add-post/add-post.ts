import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { PostService } from '../../services/post';

@Component({
  selector: 'app-add-post',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './add-post.html',
  styleUrl: './add-post.css'
})
export class AddPost {
 postContent = '';
  selectedFile: File | null = null;
  isSubmitting = false;
  message = '';

  constructor(private postService: PostService) {}

  onFileSelected(event: any): void {
    this.selectedFile = event.target.files[0] as File;
  }
onSubmit(): void {
  if (!this.postContent.trim()) {
    this.message = 'Please write something first!';
    return;
  }

  this.isSubmitting = true;
  this.message = 'Submitting your post for approval...';

  this.postService.addPost({ 
    content: this.postContent, 
    image: null
  }).subscribe({
    next: (response) => {
      this.message = 'Post submitted successfully! Waiting for admin approval.';
      this.postContent = '';
      
      // Only upload image if we have a file AND wait for it to complete
      if (this.selectedFile) {
        this.uploadImage(response.postId).then(() => {
          this.isSubmitting = false;
          this.selectedFile = null;
        });
      } else {
        this.isSubmitting = false;
        this.selectedFile = null;
      }
    },
    error: (error) => {
      this.message = 'Error submitting post. Please try again.';
      this.isSubmitting = false;
      console.error('Post submission error:', error);
    }
  });
}

// Update uploadImage to return a Promise
uploadImage(postId: number): Promise<void> {
  return new Promise((resolve, reject) => {
    if (this.selectedFile) {
      this.postService.uploadPostImage(postId, this.selectedFile).subscribe({
        next: () => {
          console.log('Image uploaded successfully');
          resolve();
        },
        error: (error) => {
          console.error('Image upload error:', error);
          reject(error);
        }
      });
    } else {
      resolve(); // No file to upload, resolve immediately
    }
  });
}   
}