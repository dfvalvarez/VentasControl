import { Injectable } from '@angular/core';
import { HttpErrorResponse, HttpEvent, HttpHandler, HttpInterceptor, HttpRequest } from '@angular/common/http';
import { Router } from '@angular/router';
import { Observable, catchError, throwError } from 'rxjs';
import { environment } from '../../../environments/environment';
import { AuthService } from '../services/auth.service';

@Injectable()
export class AuthInterceptor implements HttpInterceptor {
  constructor(private readonly authService: AuthService, private readonly router: Router) {}

  intercept(request: HttpRequest<unknown>, next: HttpHandler): Observable<HttpEvent<unknown>> {
    const isApiRequest = request.url === environment.apiUrl || request.url.startsWith(environment.apiUrl + '/');
    const isPublicAuthRequest = request.url.startsWith(environment.apiUrl + '/auth/');
    const token = this.authService.getToken();
    const protectedRequest = isApiRequest && !isPublicAuthRequest;
    const authenticatedRequest = protectedRequest && token
      ? request.clone({ setHeaders: { Authorization: `Bearer ${token}` } })
      : request;

    return next.handle(authenticatedRequest).pipe(
      catchError((error: unknown) => {
        if (protectedRequest && error instanceof HttpErrorResponse && error.status === 401
          && this.authService.getToken() === token) {
          this.authService.logout();
          void this.router.navigate(['/auth/login']);
        }
        return throwError(() => error);
      })
    );
  }
}
