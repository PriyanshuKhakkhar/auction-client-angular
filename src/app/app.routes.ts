import { Routes } from '@angular/router';
import { Home } from './home/home';

export const routes: Routes = [
  { path: '', pathMatch: 'full', component: Home, title: 'Priyanshu | Online Auctions' },
  {
    path: 'login',
    loadComponent: () => import('./login/login').then(({ Login }) => Login),
    title: 'Sign in | Priyanshu',
  },
  { path: '**', redirectTo: '' },
];
