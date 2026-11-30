import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { PrimengModule } from '../../primeng/primeng.module';
import { AppMenuComponent } from './app.menu.component';
import { AppMenuitemComponent } from './app.menuitem.component';
import { AppTopBarComponent } from './app.topbar.component';
import { AppFooterComponent } from './app.footer.component';
import { AppConfigModule } from './config/config.module';
import { AppSidebarComponent } from './app.sidebar.component';
import { AppLayoutComponent } from './app.layout.component';

@NgModule({
  declarations: [AppMenuitemComponent, AppTopBarComponent, AppFooterComponent,
    AppMenuComponent, AppSidebarComponent, AppLayoutComponent],
  // BrowserModule y las animaciones se habilitan solo en la raíz de la aplicación.
  imports: [CommonModule, FormsModule, PrimengModule, RouterModule, AppConfigModule],
  exports: [AppLayoutComponent]
})
export class AppLayoutModule {}

