import { Routes } from '@angular/router';
import { LandingPageComponent } from './features/landing/pages/landing-page/landing-page.component';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: 'inicio' },
  { path: 'inicio', component: LandingPageComponent },
  { path: 'productos', component: LandingPageComponent },
  { path: 'servicios', component: LandingPageComponent },
  { path: 'multimedia', component: LandingPageComponent },
  { path: 'precios', component: LandingPageComponent },
  { path: 'contacto', component: LandingPageComponent },
  { path: '**', redirectTo: 'inicio' },
];
