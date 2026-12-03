import { CanMatchFn, Router } from "@angular/router";
import { AuthService, Role } from "./auth.service";
import { inject } from "@angular/core";

export const roleGuard: CanMatchFn = (route, segments) => {
  const auth = inject(AuthService);
  const router = inject(Router);
  const url = '/' + segments.map(s => s.path).join('/');
  if (!auth.isLoggedIn()) return router.createUrlTree(['/login'], { queryParams: { returnUrl: url } });
  const roles = (route.data?.['roles'] ?? []) as Role[];         // roles the route requires
  return roles.length === 0 || roles.includes(auth.currentUser()!.role)
    || router.createUrlTree(['/forbidden']);                     // logged in, wrong role → 403 page
};