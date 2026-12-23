import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, throwError } from 'rxjs';
import { AuthService } from '@features/auth';
import { environment } from '@environments/environment';


const PUBLIC_AUTH_PATHS = [
  '/account/login',
  '/account/forgot-password',
  '/account/reset-password',
  '/account/confirm-security-code-for-the-email',
  '/account/resend-verification-code',
];


export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  const isApiRequest = req.url.startsWith(environment.apiUrl);
  const isPublicAuthEndpoint = PUBLIC_AUTH_PATHS.some((path) =>
    req.url.includes(path),
  );

  let outgoingReq = req;

  const token = authService.token();
  if (isApiRequest && !isPublicAuthEndpoint && token) {
    outgoingReq = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`,
      },
    });
  }

  return next(outgoingReq).pipe(
    catchError((error: unknown) => {
      if (
        error instanceof HttpErrorResponse &&
        error.status === 401 &&
        isApiRequest &&
        !isPublicAuthEndpoint
      ) {
        authService.logout();

        const currentUrl = router.url;
        if (!currentUrl.startsWith('/login')) {
          router.navigate(['/login'], {
            queryParams: { returnUrl: currentUrl },
          });
        }
      }

      return throwError(() => error);
    }),
  );
};
