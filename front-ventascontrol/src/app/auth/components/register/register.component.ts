import { Component } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { AbstractControl, FormBuilder, ValidationErrors, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { AuthService } from '../../services/auth.service';

function passwordsIguales(control: AbstractControl): ValidationErrors | null {
  return control.get('password')?.value === control.get('confirmPassword')?.value
    ? null : { passwordsDistintas: true };
}

@Component({
  selector: 'app-register',
  templateUrl: './register.component.html',
  styleUrl: './register.component.scss'
})
export class RegisterComponent {
  readonly registerForm = this.formBuilder.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100), Validators.pattern(/\S/)]],
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required, Validators.minLength(6), Validators.maxLength(25)]],
    confirmPassword: ['', Validators.required]
  }, { validators: passwordsIguales });
  enviando = false;
  error = '';
  registrado = false;

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly authService: AuthService
  ) {}

  funRegistrar(): void {
    if (this.registerForm.invalid || this.enviando || this.registrado) {
      this.registerForm.markAllAsTouched();
      return;
    }

    this.error = '';
    this.enviando = true;
    const { nombre, email, password } = this.registerForm.getRawValue();
    // La confirmación se valida aquí; la API recibe solo los datos de registro.
    this.authService.register({ nombre: nombre.trim(), email: email.trim(), password })
      .pipe(finalize(() => this.enviando = false))
      .subscribe({
        next: () => {
          this.registrado = true;
          this.registerForm.reset();
        },
        error: (err: unknown) => {
          if (err instanceof HttpErrorResponse && err.status === 409) {
            this.error = 'Ese correo ya está registrado. Puedes iniciar sesión.';
          } else if (err instanceof HttpErrorResponse && err.status === 0) {
            this.error = 'No se pudo conectar con el servidor. Comprueba que el backend esté encendido.';
          } else if (err instanceof HttpErrorResponse && err.status === 400) {
            this.error = 'Revisa los datos: nombre obligatorio, correo válido y contraseña de 6 a 25 caracteres.';
          } else {
            this.error = 'No se pudo crear la cuenta. Inténtalo de nuevo.';
          }
        }
      });
  }
}
