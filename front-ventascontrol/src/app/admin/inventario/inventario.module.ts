import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { PrimengModule } from '../../primeng/primeng.module';
import { InventarioRoutingModule } from './inventario-routing.module';
import { ProductoComponent } from './components/producto/producto.component';
import { CategoriaComponent } from './components/categoria/categoria.component';

@NgModule({
  declarations: [ProductoComponent, CategoriaComponent],
  imports: [CommonModule, InventarioRoutingModule, FormsModule, ReactiveFormsModule, PrimengModule]
})
export class InventarioModule {}
