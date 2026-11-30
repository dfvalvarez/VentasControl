import { Component } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { Router } from '@angular/router';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-login',
  templateUrl: './login.component.html',
  styleUrl: './login.component.scss'
})
export class LoginComponent {
  readonly loginForm = this.formBuilder.nonNullable.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(25)]],
    recordar: [false]
  });
  enviando = false;
  error = '';

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService,
    private readonly router: Router
  ) {}

  funIngresar(): void {
    if (this.loginForm.invalid || this.enviando) {
      this.loginForm.markAllAsTouched();
      return;
    }

    this.error = '';
    this.enviando = true;
    const { email, password, recordar } = this.loginForm.getRawValue();
    this.authService.login({ email, password }, recordar)
      .pipe(finalize(() => this.enviando = false))
      .subscribe({
        next: () => { void this.router.navigate(['/admin']); },
        error: (err: unknown) => {
          if (err instanceof HttpErrorResponse) {
            if (err.status === 0) {
              this.error = 'No se pudo conectar con el servidor. Comprueba que el backend esté encendido en el puerto 3000.';
            } else if (err.status === 401) {
              this.error = 'Correo o contraseña incorrectos.';
            } else {
              this.error = 'No se pudo iniciar sesión. Inténtalo de nuevo.';
            }
          } else {
            this.error = 'El servidor devolvió una respuesta de acceso inválida.';
          }
        }
      });
  }
}

