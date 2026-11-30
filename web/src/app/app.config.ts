import { ApplicationConfig, inject, provideAppInitializer, provideBrowserGlobalErrorListeners } from '@angular/core';
import { provideRouter } from '@angular/router';
import { routes } from './app.routes';
import { provideHttpClient, withInterceptors } from '@angular/common/http';
import { authInterceptor } from './core/auth-interceptor';
import { AuthService } from './core/auth.service';
import { catchError, of, switchMap } from 'rxjs';

export const appConfig: ApplicationConfig = {
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideRouter(routes),
    provideHttpClient(withInterceptors([authInterceptor])),
    provideAppInitializer(() => {
      const auth = inject(AuthService);
      if (!localStorage.getItem('rt')) return of(null);              // never logged in → nothing to do
      return auth.refresh().pipe(
        switchMap(() => auth.loadMe()),                              // get the user before routing starts
        catchError(() => of(null)));                                 // invalid rt → just start logged out
    }),
  ]
};
