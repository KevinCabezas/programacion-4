import { Routes } from '@angular/router';

export const authRoutes: Routes = [

  {
    path: 'login',
    loadComponent: () => import('./login/login').then((m) => m.Login),
    // redirectTo: 'login',
  },
  {
    path: 'registro',
    loadComponent: () => import('./registro/registro').then((m) => m.Registro),
    // redirectTo: 'login',
  },

];
