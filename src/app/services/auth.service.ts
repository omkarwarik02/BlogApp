import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { AppStore } from '../store/app.store';

@Injectable({ providedIn: 'root' })

export class AuthService {
    private apiUrl = 'http://localhost:5000/api/auth';

    constructor(private http:HttpClient, private store: AppStore){}

    login(data:any){
        return this.http.post<{token:string}>(`${this.apiUrl}/login`,data);
    }

    register(data:any){
        return this.http.post(`${this.apiUrl}/register`,data);
    }

    saveToken(token:string){
        this.store.setToken(token);
    }

    logout(){
        this.store.clearToken();
    }
    getToken(): string | null{
        return localStorage.getItem('token');
    }
}