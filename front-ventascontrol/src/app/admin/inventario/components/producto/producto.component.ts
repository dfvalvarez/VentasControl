import { DOCUMENT } from '@angular/common';
import { Component, Inject, OnDestroy, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { Subject, Subscription, debounceTime, distinctUntilChanged, finalize, firstValueFrom } from 'rxjs';
import { TableLazyLoadEvent } from 'primeng/table';
import Swal from 'sweetalert2';
import { crearCsvProductos } from '../../utils/productos-csv';
import { Categoria } from '../../models/categoria';
import { CrearProducto, Producto } from '../../models/producto';
import { ConsultaProductos, OrdenProducto } from '../../models/consulta-productos';
import { CategoriaService } from '../../services/categoria.service';
import { ProductoService } from '../../services/producto.service';

@Component({
  selector: 'app-producto',
  templateUrl: './producto.component.html',
  styleUrl: './producto.component.scss'
})
export class ProductoComponent implements OnInit, OnDestroy {
  productos: Producto[] = [];
  categorias: Categoria[] = [];
  producto_id = -1;
  visible = false;
  cargando = false;
  cargandoCategorias = false;
  guardando = false;
  exportando = false;
  confirmando = false;
  eliminandoId: number | null = null;
  error = '';
  errorCategorias = '';
  errorFormulario = '';
  mensaje = '';
  imagenesFallidas = new Set<string>();

  total = 0;
  first = 0;
  rows = 10;
  sortField = 'id';
  sortOrder = 1;
  q = '';
  categoriaFiltro: number | null = null;
  estadoFiltro = '';
  estados = [{ label: 'Todos los estados', value: '' },
    { label: 'Activos', value: 'true' }, { label: 'Inactivos', value: 'false' }];

  private readonly busqueda = new Subject<string>();
  private readonly suscripciones = new Subscription();
  private listadoSubscription?: Subscription;

  readonly productoForm = this.formBuilder.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(150), Validators.pattern(/\S/)]],
    descripcion: [''],
    image: ['', [Validators.maxLength(250), Validators.pattern(/^https?:\/\/\S+$/i)]],
    estado: [true],
    precio: [0, [Validators.required, Validators.min(0), Validators.max(99999999.99), Validators.pattern(/^\d+(\.\d{1,2})?$/)]],
    stock: [0, [Validators.required, Validators.min(0), Validators.max(2147483647), Validators.pattern(/^\d+$/)]],
    categoriaId: this.formBuilder.control<number | null>(null, [Validators.required, Validators.min(1)])
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly productoService: ProductoService,
    private readonly categoriaService: CategoriaService,
    @Inject(DOCUMENT) private readonly document: Document
  ) {}

  get ocupado(): boolean {
    return this.guardando || this.exportando || this.confirmando || this.eliminandoId !== null;
  }

  ngOnInit(): void {
    this.suscripciones.add(this.busqueda.pipe(debounceTime(300), distinctUntilChanged())
      .subscribe(() => this.aplicarFiltros()));
    this.actualizar();
  }

  actualizar(): void {
    if (this.ocupado) return;
    this.cargarCategorias();
    this.getProductos();
  }

  private cargarCategorias(): void {
    if (this.cargandoCategorias) return;
    this.cargandoCategorias = true;
    this.errorCategorias = '';
    this.suscripciones.add(this.categoriaService.getCategorias()
      .pipe(finalize(() => this.cargandoCategorias = false))
      .subscribe({
        next: categorias => this.categorias = categorias,
        error: () => this.errorCategorias = 'No se pudieron cargar las categorías. Pulsa Actualizar para reintentar.'
      }));
  }

  getProductos(): void {
    // Cancelar la petición anterior evita que una búsqueda lenta reemplace una más reciente.
    this.listadoSubscription?.unsubscribe();
    this.cargando = true;
    this.error = '';
    this.listadoSubscription = this.productoService.getProductosPagina(this.crearConsulta())
      .pipe(finalize(() => this.cargando = false))
      .subscribe({
        next: res => {
          this.productos = res.data;
          this.total = res.total;
          this.first = (res.page - 1) * res.limit;
          this.imagenesFallidas.clear();
        },
        error: (error: unknown) => {
          this.productos = [];
          this.total = 0;
          this.error = this.mensajeError(error);
        }
      });
  }

  cargarPagina(event: TableLazyLoadEvent): void {
    const first = event.first ?? 0;
    const rows = event.rows ?? this.rows;
    const campo = typeof event.sortField === 'string' ? event.sortField : this.sortField;
    const orden = event.sortOrder === undefined ? this.sortOrder : event.sortOrder === -1 ? -1 : 1;
    if (first === this.first && rows === this.rows && campo === this.sortField && orden === this.sortOrder) return;
    this.first = first;
    this.rows = rows;
    this.sortField = campo;
    this.sortOrder = orden;
    this.getProductos();
  }

  buscar(event: Event): void {
    this.q = (event.target as HTMLInputElement).value;
    this.busqueda.next(this.q);
  }

  aplicarFiltros(): void {
    this.first = 0;
    this.getProductos();
  }

  private crearConsulta(): ConsultaProductos {
    const campos: Record<string, OrdenProducto> = { id: 'id', nombre: 'nombre', precio: 'precio',
      stock: 'stock', 'categoria.nombre': 'categoria', estado: 'estado' };
    return {
      q: this.q.trim() || undefined,
      page: Math.floor(this.first / this.rows) + 1,
      limit: this.rows,
      sort: this.sortOrder === -1 ? 'DESC' : 'ASC',
      sortBy: campos[this.sortField] ?? 'id',
      categoriaId: this.categoriaFiltro ?? undefined,
      estado: this.estadoFiltro === 'true' || this.estadoFiltro === 'false' ? this.estadoFiltro : undefined
    };
  }

  openNew(): void {
    if (this.ocupado || this.cargando || !this.categorias.length) return;
    this.producto_id = -1;
    this.productoForm.reset({ nombre: '', descripcion: '', image: '', estado: true, precio: 0, stock: 0, categoriaId: null });
    this.errorFormulario = '';
    this.mensaje = '';
    this.visible = true;
  }

  editProduct(producto: Producto): void {
    if (this.ocupado || this.cargando) return;
    this.producto_id = producto.id;
    this.productoForm.reset({ nombre: producto.nombre, descripcion: producto.descripcion ?? '',
      precio: producto.precio, stock: producto.stock, image: producto.image ?? '', estado: producto.estado,
      categoriaId: producto.categoria?.id ?? null });
    this.errorFormulario = '';
    this.mensaje = '';
    this.visible = true;
  }

  guardarProducto(): void {
    if (this.productoForm.invalid || this.ocupado) {
      this.productoForm.markAllAsTouched();
      return;
    }
    const valores = this.productoForm.getRawValue();
    if (valores.categoriaId === null) return;
    const datos: CrearProducto = { ...valores, nombre: valores.nombre.trim(),
      descripcion: valores.descripcion.trim(), image: valores.image.trim(), categoriaId: valores.categoriaId };
    const editando = this.producto_id !== -1;
    this.guardando = true;
    this.errorFormulario = '';
    const peticion = editando
      ? this.productoService.actualizarProducto(this.producto_id, datos)
      : this.productoService.guardarProducto(datos);
    this.suscripciones.add(peticion.pipe(finalize(() => this.guardando = false)).subscribe({
      next: () => {
        this.visible = false;
        if (!editando) this.first = 0;
        this.getProductos();
        this.mensaje = editando ? 'Producto actualizado correctamente.' : 'Producto creado correctamente.';
        void Swal.fire({ icon: 'success', title: editando ? 'Producto actualizado' : 'Producto creado',
          text: this.mensaje, confirmButtonText: 'Aceptar' });
      },
      error: (error: unknown) => { this.errorFormulario = this.mensajeError(error); this.alerta(this.errorFormulario); }
    }));
  }

  async deleteProduct(producto: Producto): Promise<void> {
    if (this.ocupado || this.cargando) return;
    this.confirmando = true;
    let confirmado = false;
    try {
      const resultado = await Swal.fire({ icon: 'warning', title: '¿Eliminar producto?',
        text: `Se eliminará «${producto.nombre}» del inventario.`, showCancelButton: true,
        confirmButtonText: 'Sí, eliminar', cancelButtonText: 'Cancelar', focusCancel: true,
        reverseButtons: true, confirmButtonColor: '#dc2626' });
      confirmado = resultado.isConfirmed;
    } finally { this.confirmando = false; }
    if (!confirmado) return;
    this.eliminandoId = producto.id;
    this.suscripciones.add(this.productoService.eliminarProducto(producto.id)
      .pipe(finalize(() => this.eliminandoId = null))
      .subscribe({
        next: () => {
          this.getProductos();
          this.mensaje = 'Producto eliminado correctamente.';
          void Swal.fire({ icon: 'success', title: 'Producto eliminado', text: this.mensaje, confirmButtonText: 'Aceptar' });
        },
        error: (error: unknown) => this.alerta(this.mensajeError(error))
      }));
  }

  marcarImagenFallida(url: string | null): void {
    if (url) this.imagenesFallidas.add(url);
  }

  async exportarCSV(): Promise<void> {
    if (this.ocupado || !this.total) return;
    this.exportando = true;
    const consulta = { ...this.crearConsulta(), limit: 100 };
    try {
      const primera = await firstValueFrom(this.productoService.getProductosPagina({ ...consulta, page: 1 }));
      const productos = [...primera.data];
      for (let page = 2; page <= primera.last_page; page++) {
        const siguiente = await firstValueFrom(this.productoService.getProductosPagina({ ...consulta, page }));
        productos.push(...siguiente.data);
      }
      this.descargarCSV(productos);
    } catch (error) {
      this.alerta(this.mensajeError(error));
    } finally { this.exportando = false; }
  }

  private descargarCSV(productos: Producto[]): void {
    const archivo = new Blob([crearCsvProductos(productos)], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(archivo);
    const enlace = this.document.createElement('a');
    enlace.href = url;
    enlace.download = 'productos-ventascontrol.csv';
    enlace.style.display = 'none';
    this.document.body.appendChild(enlace);
    try { enlace.click(); } finally { enlace.remove(); setTimeout(() => URL.revokeObjectURL(url), 1000); }
  }

  stockSeverity(stock: number): 'success' | 'warning' | 'danger' {
    return stock === 0 ? 'danger' : stock <= 5 ? 'warning' : 'success';
  }

  alerta(msg: string): void {
    void Swal.fire({ icon: 'error', title: 'No se pudo completar la operación', text: msg, confirmButtonText: 'Aceptar' });
  }

  private mensajeError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) return 'No se pudo conectar con el servidor. Comprueba que el backend esté encendido.';
      if (error.status === 401) return 'Tu sesión no es válida. Inicia sesión nuevamente.';
      if (error.status === 404) return 'El producto ya no existe. Actualiza el listado.';
      if ((error.status === 400 || error.status === 409) && typeof error.error?.message === 'string') return error.error.message;
      if (error.status === 400) return 'Revisa los datos o los filtros seleccionados.';
    }
    return 'No se pudo completar la operación. Inténtalo nuevamente.';
  }

  ngOnDestroy(): void {
    this.listadoSubscription?.unsubscribe();
    this.suscripciones.unsubscribe();
    this.busqueda.complete();
  }
}
