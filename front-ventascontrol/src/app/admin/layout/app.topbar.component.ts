import { Component, ElementRef, ViewChild } from '@angular/core';
import { Router } from '@angular/router';
import { LayoutService } from './service/app.layout.service';
import { AuthService } from '../../auth/services/auth.service';

@Component({
  selector: 'app-topbar',
  templateUrl: './app.topbar.component.html'
})
export class AppTopBarComponent {
  @ViewChild('menubutton') menuButton!: ElementRef;
  @ViewChild('topbarmenubutton') topbarMenuButton!: ElementRef;
  @ViewChild('topbarmenu') menu!: ElementRef;

  constructor(
    public layoutService: LayoutService,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  get seccionActual(): string {
    if (this.router.url.includes('/inventario')) return 'Inventario';
    if (this.router.url.includes('/ventas')) return 'Ventas';
    return 'Mi cuenta';
  }

  cerrarSesion(): void {
    this.authService.logout();
    void this.router.navigate(['/auth/login']);
  }
}

