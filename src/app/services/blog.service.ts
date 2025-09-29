import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { AppStore, Blog } from '../store/app.store';
import { Observable } from 'rxjs';
@Injectable({ providedIn: 'root' })
export class BlogService {
  private apiUrl = 'http://localhost:5000/api/blogs';

  constructor(private http: HttpClient, private store: AppStore) {}

  private getAuthHeaders() {
    const token = this.store.token();
    return { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) };
  }

  getBlogs():Observable<Blog[]> {
     return this.http.get<Blog[]>(this.apiUrl);
  }

  createBlog(blog: Blog): Observable<Blog> {
    return this.http.post<Blog>(this.apiUrl, blog, this.getAuthHeaders());
  }
  updateBlog(id: string, blog: any):Observable<Blog> {
    return this.http.put<Blog>(`${this.apiUrl}/${id}`, blog, this.getAuthHeaders());
  }

  deleteBlog(id: string): Observable<any> {
    return this.http.delete(`${this.apiUrl}/${id}`, this.getAuthHeaders());
  }
}
