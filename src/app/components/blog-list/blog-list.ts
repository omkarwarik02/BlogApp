import { Component, inject, OnInit } from '@angular/core';
import { PanelModule } from 'primeng/panel';
import { ButtonModule } from 'primeng/button';
import { CommonModule } from '@angular/common';
import { Router, ActivatedRoute } from '@angular/router';
import { BlogService } from '../../services/blog.service';
import { Blog } from '../../store/app.store';
import { AppStore } from '../../store/app.store';
import { Divider } from "primeng/divider";
import { MessageService } from 'primeng/api';
@Component({
  selector: 'app-blog-list',
  standalone: true, 
  imports: [PanelModule, ButtonModule, CommonModule, Divider],
  templateUrl: './blog-list.html',
  styleUrls: ['./blog-list.scss']
})
export class BlogList implements OnInit {
  private router = inject(Router);
  private route = inject(ActivatedRoute);
  private blogService = inject(BlogService);
  private store = inject(AppStore);
  private messageService = inject(MessageService);

  blogs: Blog[] = [];

  ngOnInit() {
    this.blogService.getBlogs().subscribe({
      next: (data) => (this.blogs = data),
      error: (err) => console.log(err)
    });
  }

  update(blog: Blog) {
    this.router.navigate(['blog-edit', blog._id]);
  }

  delete(blog: Blog) {
  if (!confirm(`Are you sure you want to delete "${blog.title}"?`)) return;

  this.blogService.deleteBlog(blog._id).subscribe({
    next: () => {
       this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Please fill all fields', life: 3000 });
      this.blogs = this.blogs.filter(b => b._id !== blog._id);
    },
    error: (err) => {
      console.error("Error deleting blog:", err);
    }
  });
}

}
