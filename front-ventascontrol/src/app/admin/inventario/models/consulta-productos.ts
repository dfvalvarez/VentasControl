import { Producto } from './producto';

export type OrdenProducto = 'id' | 'nombre' | 'precio' | 'stock' | 'categoria' | 'estado';

export interface ConsultaProductos {
  q?: string;
  page?: number;
  limit?: number;
  sort?: 'ASC' | 'DESC';
  sortBy?: OrdenProducto;
  categoriaId?: number;
  estado?: 'true' | 'false';
}

export interface PaginaProductos {
  data: Producto[];
  total: number;
  page: number;
  last_page: number;
  limit: number;
}
