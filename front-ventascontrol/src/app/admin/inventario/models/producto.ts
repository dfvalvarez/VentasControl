import { Categoria } from './categoria';

export interface Producto {
  id: number;
  nombre: string;
  descripcion: string | null;
  precio: number;
  stock: number;
  image: string | null;
  estado: boolean;
  categoria: Categoria | null;
}

export interface CrearProducto {
  nombre: string;
  descripcion: string;
  precio: number;
  stock: number;
  image: string;
  estado: boolean;
  categoriaId: number;
}

