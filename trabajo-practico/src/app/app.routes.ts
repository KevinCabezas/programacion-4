import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    // component: Login,
    redirectTo: 'bienvenida',
    pathMatch: 'full',
  },
  {
    path: 'bienvenida',
    loadComponent: () => import('./pages/bienvenida/bienvenida').then((m) => m.Bienvenida),
  },
  {
    path: 'auth',
    loadComponent: () => import('./pages/auth/auth').then((archivo) => archivo.Auth),
    loadChildren: () => import('./pages/auth/auth.routes').then((routes) => routes.authRoutes),
  },
  {
    path: '**',
    // component: Error,
    loadComponent: () => import('./pages/error/error').then((m) => m.Error),
    // redirectTo: 'login',
  }
];
