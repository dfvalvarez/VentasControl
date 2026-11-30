import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../auth/services/auth.service';

@Component({
  selector: 'app-layout',
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.scss'
})
export class LayoutComponent {
  constructor(private readonly authService: AuthService, private readonly router: Router) {}

  cerrarSesion(): void {
    this.authService.logout();
    void this.router.navigate(['/auth/login']);
  }
}
