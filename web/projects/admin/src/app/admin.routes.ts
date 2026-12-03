import { Routes } from '@angular/router';

// What the shell will mount under /admin. '' = the /admin URL itself.
export const ADMIN_ROUTES: Routes = [
  {
    path: '',
    loadComponent: () => import('./pages/admin/admin').then(m => m.Admin),
  },
];