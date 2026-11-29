import {HttpInterceptorFn} from '@angular/common/http';
import {inject} from '@angular/core';
import {catchError, throwError} from 'rxjs';
import {AuthService} from '../services/auth/auth-service';

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const token = authService.getToken();
  const isLoginRequest = req.url.includes("/auth/login");

  // Spring rejects a stale bearer token with an empty 401 even on the permitted login endpoint.
  const authReq = token && !isLoginRequest ? req.clone({setHeaders: {Authorization: `Bearer ${token}`}}) : req;

  return next(authReq).pipe(
    catchError(err => {
      if (err.status === 401 && !isLoginRequest) {
        authService.logout();
      }
      return throwError(() => err);
    })
  );
};
