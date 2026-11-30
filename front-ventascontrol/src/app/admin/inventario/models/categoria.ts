export interface Categoria {
  id: number;
  nombre: string;
  descripcion: string | null;
}

export interface CrearCategoria {
  nombre: string;
  descripcion: string;
}
