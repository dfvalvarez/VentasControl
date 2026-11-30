import { Module } from '@nestjs/common';
import { CategoriasModule } from '../categorias/categorias.module';
import { DatabaseModule } from '../../database/database.module';
import { ProductosService } from './productos.service';
import { ProductosController } from './productos.controller';
import { productosProviders } from './productos.providers';

@Module({
  imports: [DatabaseModule, CategoriasModule],
  controllers: [ProductosController],
  providers: [ProductosService, ...productosProviders],
  exports: [...productosProviders],
})
export class ProductosModule {}

