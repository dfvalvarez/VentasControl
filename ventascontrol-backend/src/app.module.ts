import { Module } from '@nestjs/common';
import { ConfigModule } from './config/config.module';
import { DatabaseModule } from './database/database.module';
import { AuthModule } from './modules/auth/auth.module';
import { UsuariosModule } from './modules/usuarios/usuarios.module';
import { PerfilesModule } from './modules/perfiles/perfiles.module';
import { CategoriasModule } from './modules/categorias/categorias.module';
import { ProductosModule } from './modules/productos/productos.module';
import { VentasModule } from './modules/ventas/ventas.module';
import { DetalleVentasModule } from './modules/detalle-ventas/detalle-ventas.module';

@Module({
  imports: [
    ConfigModule,
    DatabaseModule,
    AuthModule,
    UsuariosModule,
    PerfilesModule,
    CategoriasModule,
    ProductosModule,
    VentasModule,
    DetalleVentasModule,
  ],
})
export class AppModule {}
