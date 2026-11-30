import { Injectable } from '@angular/core';
import { HttpClient, HttpParams } from '@angular/common/http';
import { Observable, map } from 'rxjs';
import { environment } from '../../../../environments/environment';
import { CrearProducto, Producto } from '../models/producto';
import { ConsultaProductos, PaginaProductos } from '../models/consulta-productos';

type ProductoApi = Omit<Producto, 'precio'> & { precio: number | string };
type PaginaProductosApi = Omit<PaginaProductos, 'data'> & { data: ProductoApi[] };

@Injectable({ providedIn: 'root' })
export class ProductoService {
  private readonly url = `${environment.apiUrl}/productos`;

  constructor(private readonly http: HttpClient) {}

  getProductosPagina(consulta: ConsultaProductos): Observable<PaginaProductos> {
    let params = new HttpParams();
    for (const [campo, valor] of Object.entries(consulta)) {
      if (valor !== undefined && valor !== '') params = params.set(campo, String(valor));
    }
    return this.http.get<PaginaProductosApi>(`${this.url}/back`, { params }).pipe(
      map(res => ({ ...res, data: res.data.map(producto => this.normalizar(producto)) }))
    );
  }

  guardarProducto(producto: CrearProducto): Observable<Producto> {
    return this.http.post<ProductoApi>(this.url, producto).pipe(map(res => this.normalizar(res)));
  }

  actualizarProducto(id: number, producto: CrearProducto): Observable<Producto> {
    return this.http.patch<ProductoApi>(`${this.url}/${id}`, producto).pipe(map(res => this.normalizar(res)));
  }

  eliminarProducto(id: number): Observable<unknown> {
    return this.http.delete(`${this.url}/${id}`);
  }

  private normalizar(producto: ProductoApi): Producto {
    return { ...producto, precio: Number(producto.precio) };
  }
}
