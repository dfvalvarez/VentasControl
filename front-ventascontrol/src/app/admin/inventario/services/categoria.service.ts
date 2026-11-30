import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { Categoria, CrearCategoria } from '../models/categoria';

@Injectable({ providedIn: 'root' })
export class CategoriaService {
  private readonly url = `${environment.apiUrl}/categorias`;

  constructor(private readonly http: HttpClient) {}

  getCategorias(): Observable<Categoria[]> {
    return this.http.get<Categoria[]>(this.url);
  }

  guardarCategoria(categoria: CrearCategoria): Observable<Categoria> {
    return this.http.post<Categoria>(this.url, categoria);
  }

  actualizarCategoria(id: number, categoria: CrearCategoria): Observable<Categoria> {
    return this.http.patch<Categoria>(`${this.url}/${id}`, categoria);
  }

  eliminarCategoria(id: number): Observable<Categoria> {
    return this.http.delete<Categoria>(`${this.url}/${id}`);
  }
}
