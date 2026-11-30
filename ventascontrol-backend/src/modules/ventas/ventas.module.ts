import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../database/database.module';
import { VentasService } from './ventas.service';
import { VentasController } from './ventas.controller';
import { ventasProviders } from './ventas.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [VentasController],
  providers: [VentasService, ...ventasProviders],
  exports: [...ventasProviders],
})
export class VentasModule {}
