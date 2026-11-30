import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { VentasRoutingModule } from './ventas-routing.module';
import { ListaVentasComponent } from './components/lista-ventas/lista-ventas.component';
import { NuevaVentaComponent } from './components/nueva-venta/nueva-venta.component';


@NgModule({
  declarations: [
    ListaVentasComponent,
    NuevaVentaComponent
  ],
  imports: [
    CommonModule,
    VentasRoutingModule
  ]
})
export class VentasModule { }
