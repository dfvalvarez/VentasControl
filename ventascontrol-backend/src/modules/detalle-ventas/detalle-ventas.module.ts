import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../database/database.module';
import { DetalleVentasService } from './detalle-ventas.service';
import { DetalleVentasController } from './detalle-ventas.controller';
import { detalleVentasProviders } from './detalle-ventas.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [DetalleVentasController],
  providers: [DetalleVentasService, ...detalleVentasProviders],
  exports: [...detalleVentasProviders],
})
export class DetalleVentasModule {}
