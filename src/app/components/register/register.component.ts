import { Component } from '@angular/core';
import { OnInit,NgModule, inject } from '@angular/core';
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



@Component({
  selector: 'app-register.component',
  imports: [CommonModule,
    ReactiveFormsModule,
    DividerModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    ToastModule,
    MessageModule,
    CardModule
],
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent implements OnInit {

   private messageService = inject(MessageService);
   private fb = inject(FormBuilder);
   private auth = inject(AuthService);
   private router = inject(Router);
  registerForm!: FormGroup;
  formSubmitted = false; 

  ngOnInit(){
    this.registerForm = this.fb.group({
      email: ['', [Validators.required,Validators.email]],
      password: ['', Validators.required]
    })

  }

  register(){
    if(this.registerForm.invalid)return ;
    this.auth.register(this.registerForm.value).subscribe({
      next:(res:any) => {
        this.auth.saveToken(res.token);
         this.messageService.add({ severity: 'success', summary: 'Success', detail: 'Registration successful!', life: 3000 });
      setTimeout(() => this.router.navigate(['/']), 500); 

      }
    })
  }
isInvalid(controlName: string) {
    const control = this.registerForm.get(controlName);
    return control?.invalid && (control.touched || this.formSubmitted);
  }
  

}
