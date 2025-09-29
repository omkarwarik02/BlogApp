import { Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { RegisterComponent } from './components/register/register.component';
import { Layout } from './Layout/layout';
import { BlogCreate } from './components/blog-create/blog-create';
import { BlogList } from './components/blog-list/blog-list';
import { Dashboard } from './components/dashboard/dashboard';
import { BlogEdit } from './components/blog-edit/blog-edit';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'login' },
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  

  {path: '',
    component: Layout,
    children:[
      {
        path:'blog-create',
        component:BlogCreate
      },
      {
        path:'blog-list',
        component: BlogList
      },
      {
        path:'dashboard',
        component:Dashboard
      },
      {path:'blog-edit/:id', component: BlogEdit},

    ]
  }
];
