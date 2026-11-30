import { inject } from '@angular/core';
import { CanActivateChildFn, Router } from '@angular/router';
import { AuthService } from '../services/auth.service';

// Esta comprobación controla la navegación. NestJS valida la firma del JWT en la API.
export const authGuard: CanActivateChildFn = () => {
  const auth = inject(AuthService);
  return auth.isAuthenticated() || inject(Router).createUrlTree(['/auth/login']);
};
