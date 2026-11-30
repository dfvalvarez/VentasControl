import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { ListaVentasComponent } from './components/lista-ventas/lista-ventas.component';
import { NuevaVentaComponent } from './components/nueva-venta/nueva-venta.component';

const routes: Routes = [
  { path: '', redirectTo: 'lista-ventas', pathMatch: 'full' },
  { path: 'lista-ventas', component: ListaVentasComponent },
  { path: 'nueva-venta', component: NuevaVentaComponent }
];

@NgModule({ imports: [RouterModule.forChild(routes)], exports: [RouterModule] })
export class VentasRoutingModule {}
