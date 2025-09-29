import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { EditorModule } from 'primeng/editor';
import { ToastModule } from 'primeng/toast';
import { MessageModule } from 'primeng/message';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { BlogService } from '../../services/blog.service';
import { ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-blog-edit',
  standalone: true,
  imports: [EditorModule, ToastModule, ButtonModule, ReactiveFormsModule, MessageModule],
  templateUrl: './blog-edit.html',
  styleUrls: ['./blog-edit.scss']
})
export class BlogEdit implements OnInit {
  private messageService = inject(MessageService);
  private blogService = inject(BlogService);
  private route = inject(ActivatedRoute);
  private router = inject(Router);

  editForm!: FormGroup;
  formSubmitted: boolean = false;
  blogId!: string;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.editForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required]
    });

    // Get blog id from URL
    this.blogId = this.route.snapshot.paramMap.get('id')!;

    if (this.blogId) {
      // Load existing blog to prefill form
      this.blogService.getBlogs().subscribe({
        next: (blogs) => {
          const blog = blogs.find((b) => b._id === this.blogId);
          if (blog) {
            this.editForm.patchValue({
              title: blog.title,
              content: blog.content
            });
          }
        },
        error: (err) => console.error(err)
      });
    }
  }

  onSubmit() {
    this.formSubmitted = true;
    if (this.editForm.invalid) return;

    const formValue = this.editForm.value;

  this.blogService.updateBlog(this.blogId, formValue).subscribe({
  next: () => {
    this.messageService.add({
      severity: 'success',
      summary: 'Blog Updated',
      detail: 'Your blog has been updated successfully',
      life: 3000
    });

    // Navigate to the correct blog list page
    setTimeout(() => this.router.navigate(['/blog-list']), 1500);
  },
  error: () => {
    this.messageService.add({
      severity: 'error',
      summary: 'Error',
      detail: 'Failed to update blog',
      life: 3000
    });
  }
});

  }

  isInvalid(controlName: string) {
    const control = this.editForm.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }
}
