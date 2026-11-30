import { Component, OnInit } from '@angular/core';
import { HttpErrorResponse } from '@angular/common/http';
import { FormBuilder, Validators } from '@angular/forms';
import { finalize } from 'rxjs';
import { Table } from 'primeng/table';
import Swal from 'sweetalert2';
import { Categoria } from '../../models/categoria';
import { CategoriaService } from '../../services/categoria.service';

@Component({
  selector: 'app-categoria',
  templateUrl: './categoria.component.html',
  styleUrl: './categoria.component.scss'
})
export class CategoriaComponent implements OnInit {
  categorias: Categoria[] = [];
  // -1 identifica una categoría nueva; otro valor identifica la que se edita.
  categoria_id = -1;
  visible = false;
  cargando = false;
  guardando = false;
  confirmando = false;
  eliminandoId: number | null = null;
  error = '';
  errorFormulario = '';
  mensaje = '';

  readonly categoriaForm = this.formBuilder.nonNullable.group({
    nombre: ['', [Validators.required, Validators.maxLength(100), Validators.pattern(/\S/)]],
    descripcion: ['']
  });

  constructor(
    private readonly formBuilder: FormBuilder,
    private readonly categoriaService: CategoriaService
  ) {}

  get ocupado(): boolean {
    return this.guardando || this.confirmando || this.eliminandoId !== null;
  }

  ngOnInit(): void {
    this.getCategorias();
  }

  getCategorias(): void {
    if (this.cargando || this.ocupado) return;
    this.cargando = true;
    this.error = '';
    this.categoriaService.getCategorias()
      .pipe(finalize(() => this.cargando = false))
      .subscribe({
        next: categorias => this.categorias = categorias,
        error: (error: unknown) => this.error = this.mensajeError(error)
      });
  }

  mostrarDialog(): void {
    if (this.ocupado || this.cargando) return;
    this.categoria_id = -1;
    this.categoriaForm.reset();
    this.errorFormulario = '';
    this.mensaje = '';
    this.visible = true;
  }

  editarCategoria(categoria: Categoria): void {
    if (this.ocupado || this.cargando) return;
    this.categoria_id = categoria.id;
    this.categoriaForm.reset({ nombre: categoria.nombre, descripcion: categoria.descripcion ?? '' });
    this.errorFormulario = '';
    this.mensaje = '';
    this.visible = true;
  }

  guardarCategoria(): void {
    if (this.categoriaForm.invalid || this.ocupado) {
      this.categoriaForm.markAllAsTouched();
      return;
    }
    this.guardando = true;
    this.errorFormulario = '';
    const { nombre, descripcion } = this.categoriaForm.getRawValue();
    const datos = { nombre: nombre.trim(), descripcion: descripcion.trim() };
    const editando = this.categoria_id !== -1;
    const peticion = editando
      ? this.categoriaService.actualizarCategoria(this.categoria_id, datos)
      : this.categoriaService.guardarCategoria(datos);

    peticion.pipe(finalize(() => this.guardando = false)).subscribe({
      next: categoria => {
        this.categorias = editando
          ? this.categorias.map(actual => actual.id === categoria.id ? categoria : actual)
          : [...this.categorias, categoria].sort((a, b) => a.id - b.id);
        this.visible = false;
        this.error = '';
        this.mensaje = editando ? 'Categoría actualizada correctamente.' : 'Categoría guardada correctamente.';
        void Swal.fire({ icon: 'success', title: editando ? 'Categoría actualizada' : 'Categoría creada',
          text: this.mensaje, confirmButtonText: 'Aceptar' });
      },
      error: (error: unknown) => {
        this.errorFormulario = this.mensajeError(error);
        this.alerta(this.errorFormulario);
      }
    });
  }

  async eliminarCategoria(categoria: Categoria): Promise<void> {
    if (this.ocupado || this.cargando) return;
    this.confirmando = true;
    let confirmado = false;
    try {
      const respuesta = await Swal.fire({
        icon: 'warning', title: '¿Eliminar categoría?',
        text: `Se eliminará «${categoria.nombre}». Los productos asociados quedarán sin categoría.`,
        showCancelButton: true, confirmButtonText: 'Sí, eliminar', cancelButtonText: 'Cancelar',
        confirmButtonColor: '#dc2626', focusCancel: true, reverseButtons: true
      });
      confirmado = respuesta.isConfirmed;
    } finally {
      this.confirmando = false;
    }
    if (!confirmado) return;

    this.eliminandoId = categoria.id;
    this.mensaje = '';
    this.categoriaService.eliminarCategoria(categoria.id)
      .pipe(finalize(() => this.eliminandoId = null))
      .subscribe({
        next: () => {
          this.categorias = this.categorias.filter(actual => actual.id !== categoria.id);
          this.error = '';
          this.mensaje = 'Categoría eliminada correctamente.';
          void Swal.fire({ icon: 'success', title: 'Categoría eliminada', text: this.mensaje, confirmButtonText: 'Aceptar' });
        },
        error: (error: unknown) => this.alerta(this.mensajeError(error))
      });
  }

  alerta(msg: string): void {
    void Swal.fire({ icon: 'error', title: 'No se pudo completar la operación', text: msg, confirmButtonText: 'Aceptar' });
  }

  filtrar(tabla: Table, event: Event): void {
    tabla.filterGlobal((event.target as HTMLInputElement).value, 'contains');
  }

  private mensajeError(error: unknown): string {
    if (error instanceof HttpErrorResponse) {
      if (error.status === 0) return 'No se pudo conectar con el servidor. Comprueba que el backend esté encendido.';
      if (error.status === 401) return 'Tu sesión no es válida. Inicia sesión nuevamente.';
      if (error.status === 400) return 'Revisa los datos: el nombre es obligatorio y admite hasta 100 caracteres.';
      if (error.status === 404) return 'La categoría ya no existe. Actualiza el listado.';
    }
    return 'No se pudo completar la operación. Inténtalo nuevamente.';
  }
}
