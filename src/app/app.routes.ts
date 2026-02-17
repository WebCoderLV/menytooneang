import { Routes } from '@angular/router';

export const routes: Routes = [
  { path: '', redirectTo: 'juser', pathMatch: 'full' },
  { path: 'juser', loadComponent: () => import('./juser/juser').then((m) => m.Juser) },
  { path: 'kids', loadComponent: () => import('./kids/kids').then((m) => m.Kids) },
  { path: '**', redirectTo: 'juser' },
];
