import { Component, OnInit,NgModule, inject } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule,FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { DividerModule } from 'primeng/divider';
import { ButtonModule } from 'primeng/button';
import { InputTextModule } from 'primeng/inputtext';
import { PasswordModule } from 'primeng/password';
import { ToastModule } from 'primeng/toast';
import{MessageModule} from'primeng/message';
import { MessageService } from 'primeng/api';

import { CardModule } from 'primeng/card';
import { RegisterComponent } from '../register/register.component';



@Component({
  selector: 'app-login',
  templateUrl: './login.html',
  styleUrls: ['./login.scss'],
  standalone: true,
   providers: [MessageService],
  imports: [
    CommonModule,
    ReactiveFormsModule,
    DividerModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    ToastModule,
    MessageModule,
    CardModule,
    
    
  ]
})
export class LoginComponent implements OnInit {
  private messageService = inject(MessageService);
  loginForm!: FormGroup;
  formSubmitted = false;

  constructor(private fb: FormBuilder, private auth: AuthService, private router: Router, ) {}

  ngOnInit() {
    this.loginForm = this.fb.group({
      email: ['', [Validators.required,Validators.email]],
      password: ['', Validators.required]
    });
  }

login() {
  if (this.loginForm.invalid) {
    this.formSubmitted = true; // optional, to trigger error messages
    this.messageService.add({ severity: 'error', summary: 'Error', detail: 'Please fill all fields', life: 3000 });
    return; // return only if form is invalid
  }

  this.auth.login(this.loginForm.value).subscribe({
    next: (res: any) => {
      this.auth.saveToken(res.token);
      this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Login successful!', life: 3000 });
      setTimeout(() => this.router.navigate(['/dashboard']), 500); 
    },
    error: (err) => {
      this.messageService.add({ severity: 'error', summary: 'Login Failed', detail: err.error.msg, life: 3000 });
    }
  });
}

  GoToRegister() {
    this.router.navigate(['/register']);
  }

  
   isInvalid(controlName: string) {
    const control = this.loginForm.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }
}
