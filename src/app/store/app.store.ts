import { Injectable,signal, computed } from "@angular/core";

export interface Blog {
    _id: string;
    title: string;
    content: string;
    author: string;
}

export interface AppState {
    token: string | null;
    blogs: Blog[];
}

@Injectable({providedIn:'root'})

export class AppStore{
     private state =signal<AppState>({token:localStorage.getItem('token'),blogs:[]});

     readonly token = computed (()=>this.state().token);
     readonly blogs = computed (()=>this.state().blogs);

     getToken() {
  return localStorage.getItem('token');
}

     setToken(token:string) {
        localStorage.setItem('token',token);
        this.state.update(s =>({...s,token}))
     }

     clearToken(){ 
        localStorage.removeItem('token');
        this.state.update(s=>({...s, token: null}));
     }
     setBlogs(blogs: Blog[]){
        this.state.update(s=>({...s, blogs}));
     }
     addBlog(blog:Blog){
        this.state.update(s=>({...s, blogs:[...s.blogs,blog]}));
     }
     updateBlog(updated:Blog){
        this.state.update(s=>({...s,blogs:s.blogs.map(b=>b._id === updated._id ? updated :b)}));
     }
     deleteBlog(blogId: string){
        this.state.update(s=>({...s,blogs:s.blogs.filter(b => b._id !== blogId)}));

     }
}

