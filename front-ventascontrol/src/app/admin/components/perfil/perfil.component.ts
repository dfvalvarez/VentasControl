import { Component } from '@angular/core';
import { AuthService } from '../../../auth/services/auth.service';

@Component({
  selector: 'app-perfil',
  templateUrl: './perfil.component.html',
  styleUrl: './perfil.component.scss'
})
export class PerfilComponent {
  email = '';
  rol = '';

  constructor(authService: AuthService) {
    const token = authService.getToken();
    if (token) {
      try {
        const payload = JSON.parse(atob(token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
        this.email = typeof payload.email === 'string' ? payload.email : '';
        this.rol = typeof payload.rol === 'string' ? payload.rol : '';
      } catch {
        // El guard de autenticación controla el acceso a esta pantalla.
      }
    }
  }
}
