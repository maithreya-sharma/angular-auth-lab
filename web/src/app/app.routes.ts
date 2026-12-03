import { Routes } from '@angular/router';
import { authGuard } from 'auth-lib';
import { roleGuard } from 'auth-lib';
import { loadRemoteModule } from '@angular-architects/native-federation';

export const routes: Routes = [
  {
    path: '', pathMatch: 'full', redirectTo: 'dashboard'
  },
  {
    path: 'login',
    loadComponent: () => import('./pages/login/login').then(m => m.Login)
  },
  {
    path: 'dashboard',
    canActivate: [authGuard],
    loadComponent: () => import('./pages/dashboard/dashboard').then(m => m.Dashboard)
  },
  {
    path: 'admin', canMatch: [roleGuard], data: {roles: ['admin']},
    loadChildren: () => loadRemoteModule('admin', './routes').then(m => m.ADMIN_ROUTES)
  },
  {
    path: 'forbidden',
    loadComponent: () => import('./pages/forbidden/forbidden').then(m => m.Forbidden)
  },
  {
    path: '**',
    redirectTo: 'dashboard'
  }
];
