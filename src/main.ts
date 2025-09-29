import { bootstrapApplication } from '@angular/platform-browser';
import { provideRouter } from '@angular/router';
import { routes } from './app/app.routes';
import { importProvidersFrom } from '@angular/core';
import { ReactiveFormsModule } from '@angular/forms';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { provideHttpClient } from '@angular/common/http';
import { providePrimeNG } from 'primeng/config';
import 'zone.js';
import { App } from './app/app';
import Material from '@primeuix/themes/material';
import { MessageService } from 'primeng/api';

bootstrapApplication(App, {  // ✅ bootstrap App instead of LoginComponent
  providers: [
    MessageService,
    provideRouter(routes),
    importProvidersFrom(ReactiveFormsModule, BrowserAnimationsModule),
    provideHttpClient(),
    providePrimeNG({
      theme: { preset: Material }
    })
  ]
})
.catch(err => console.error(err));
