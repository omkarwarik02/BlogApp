import { Component, inject, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { EditorModule } from 'primeng/editor';
import { ToastModule } from 'primeng/toast';
import { MessageModule } from 'primeng/message';
import { ButtonModule } from 'primeng/button';
import { MessageService } from 'primeng/api';
import { BlogService } from '../../services/blog.service';

@Component({
  selector: 'app-blog-create',
  imports: [EditorModule, ToastModule, ButtonModule, ReactiveFormsModule, MessageModule],
  templateUrl: './blog-create.html',
  styleUrls: ['./blog-create.scss']
})
export class BlogCreate implements OnInit {
  private messageService = inject(MessageService);
  private blogService = inject(BlogService);

  createForm!: FormGroup;
  formSubmitted: boolean = false;

  constructor(private fb: FormBuilder) {}

  ngOnInit() {
    this.createForm = this.fb.group({
      title: ['', Validators.required],
      content: ['', Validators.required] // Add content field if needed
    });
  }

  onSubmit() {
    this.formSubmitted = true;
    if (this.createForm.invalid) return;

    const formValue = this.createForm.value;

    this.blogService.createBlog(formValue).subscribe({
      next: (res) => {
        this.messageService.add({
          severity: 'success',
          summary: 'Blog Created',
          detail: 'Your blog has been posted successfully',
          life: 3000
        });
        this.createForm.reset();
        this.formSubmitted = false;
      },
      error: (err) => {
        this.messageService.add({
          severity: 'error',
          summary: 'Error',
          detail: 'Failed to create blog',
          life: 3000
        });
      }
    });
  }

  isInvalid(controlName: string) {
    const control = this.createForm.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }
}
