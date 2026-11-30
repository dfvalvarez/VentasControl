import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, tap } from 'rxjs';
import { environment } from '../../../environments/environment';

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterCredentials extends LoginCredentials {
  nombre: string;
}

export interface RegisteredUser {
  id: number;
  nombre: string;
  email: string;
  rol: 'administrador' | 'vendedor';
}

export interface LoginResponse {
  token: string;
}

@Injectable({ providedIn: 'root' })
export class AuthService {
  constructor(private readonly http: HttpClient) {}

  register(credentials: RegisterCredentials): Observable<RegisteredUser> {
    return this.http.post<RegisteredUser>(`${environment.apiUrl}/auth/register`, credentials);
  }

  login(credentials: LoginCredentials, recordar = false): Observable<LoginResponse> {
    return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, credentials).pipe(
      tap(response => {
        if (!response.token) {
          throw new Error('El servidor no devolvió un token de acceso.');
        }
        // Solo guardamos el token; nunca la contraseña.
        this.logout();
        const storage = recordar ? localStorage : sessionStorage;
        storage.setItem('token', response.token);
      })
    );
  }

  getToken(): string | null {
    return sessionStorage.getItem('token') || localStorage.getItem('token');
  }

  isAuthenticated(): boolean {
    const token = this.getToken();
    if (!token) return false;

    try {
      const parts = token.split('.');
      if (parts.length !== 3) throw new Error('Token inválido');
      const payload = JSON.parse(atob(parts[1].replace(/-/g, '+').replace(/_/g, '/')));
      if (typeof payload.exp === 'number' && payload.exp * 1000 > Date.now()) {
        return true;
      }
    } catch {
      // Un token ilegible tampoco permite entrar a administración.
    }
    this.logout();
    return false;
  }

  logout(): void {
    localStorage.removeItem('token');
    sessionStorage.removeItem('token');
  }
}
