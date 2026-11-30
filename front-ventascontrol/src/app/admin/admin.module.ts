import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { AdminRoutingModule } from './admin-routing.module';
import { PerfilComponent } from './components/perfil/perfil.component';
import { AppLayoutModule } from './layout/app.layout.module';

@NgModule({
  declarations: [PerfilComponent],
  imports: [CommonModule, AdminRoutingModule, AppLayoutModule]
})
export class AdminModule {}
