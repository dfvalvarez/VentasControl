import { Producto } from '../models/producto';

function celda(valor: string | number): string {
  const texto = String(valor);
  // Evitamos fórmulas al abrir textos de usuarios en Excel.
  const seguro = /^[\s\uFEFF]*[=+\-@]|^[\t\r\n]/.test(texto) ? "'" + texto : texto;
  return '"' + seguro.replace(/"/g, '""') + '"';
}

export function crearCsvProductos(productos: readonly Producto[]): string {
  const encabezados = ['ID', 'Nombre', 'Descripción', 'Precio USD', 'Stock', 'Categoría'];
  const filas = productos.map(producto => [
    producto.id, producto.nombre, producto.descripcion ?? '',
    producto.precio.toFixed(2).replace('.', ','), producto.stock, producto.categoria?.nombre ?? ''
  ]);
  const contenido = [encabezados, ...filas].map(fila => fila.map(celda).join(';')).join('\r\n');
  // UTF-8 con BOM conserva las tildes; el punto y coma coincide con Excel en español.
  return '\uFEFF' + contenido + '\r\n';
}

