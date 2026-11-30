import { Component } from '@angular/core';
import { MenuItem } from 'primeng/api';

@Component({
  selector: 'app-menu',
  templateUrl: './app.menu.component.html'
})
export class AppMenuComponent {
  model: MenuItem[] = [
    {
      label: 'Administración', items: [
        { label: 'Mi perfil', icon: 'pi pi-fw pi-user', routerLink: ['/admin/perfil'] }
      ]
    },
    {
      label: 'Inventario', items: [
        { label: 'Categorías', icon: 'pi pi-fw pi-tags', routerLink: ['/admin/inventario/categoria'] },
        { label: 'Productos', icon: 'pi pi-fw pi-box', routerLink: ['/admin/inventario/producto'] }
      ]
    },
    {
      label: 'Ventas', items: [
        { label: 'Historial de ventas', icon: 'pi pi-fw pi-list', routerLink: ['/admin/ventas/lista-ventas'] },
        { label: 'Nueva venta', icon: 'pi pi-fw pi-shopping-cart', routerLink: ['/admin/ventas/nueva-venta'] }
      ]
    }
  ];
}
