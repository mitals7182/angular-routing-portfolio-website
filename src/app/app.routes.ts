 import { Routes } from '@angular/router';

import { HomeComponent } from './home-component/home-component';
import { AboutComponent } from './about-component/about-component';
import { ProjectComponent } from './project-component/project-component';
import { ContactComponent } from './contact-component/contact-component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'about', component: AboutComponent },
  { path: 'projects', component: ProjectComponent },
  { path: 'contact', component: ContactComponent },
  { path: '**', redirectTo: '' }
];