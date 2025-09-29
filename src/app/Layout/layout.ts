import { Component,inject,OnInit,ViewChild  } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { BadgeModule } from 'primeng/badge';
import { AvatarModule } from 'primeng/avatar';
import { InputTextModule } from 'primeng/inputtext';
import { CommonModule } from '@angular/common';
import { Ripple } from 'primeng/ripple';
import { Menubar } from 'primeng/menubar';
import { Router } from '@angular/router';
import { StyleClass } from 'primeng/styleclass';
import { Drawer } from 'primeng/drawer';
import { DrawerModule } from 'primeng/drawer';
import { ButtonModule } from 'primeng/button';

@Component({
  selector: 'app-layout',
  imports: [RouterOutlet, BadgeModule, AvatarModule, InputTextModule, Ripple, CommonModule,Menubar,ButtonModule,DrawerModule,StyleClass],
  templateUrl: './layout.html',
  styleUrl: './layout.scss'
})
export class Layout implements OnInit {
  private router = inject(Router);
  items: MenuItem[] | undefined;
  logout() {
    // remove token
    localStorage.removeItem('token');

    // redirect to login
    this.router.navigate(['/login']);
  }

  ngOnInit() {
     this.items = [
            {
                label: 'Home',
                icon: 'pi pi-home',
                 root: true,
                command: ()=>{
                  this.router.navigate(['/dashboard'])
                }
            },
            {
              label:'Create',
              icon:'pi pi-home',
              root:true,
              command:() =>{
                this.router.navigate(['/blog-create'])
              }
            },
            {
              label:'Blogs',
              icon:'pi pi-home',
              root:true,
              command:() =>{
                this.router.navigate(['/blog-list'])
              }
            },
            {
                label: 'Logout',
                icon:'pi pi-home',
              root:true,
               command:() =>{
                this.logout();
               }

    
            },
            
        ];
    }
    
}
