import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../database/database.module';
import { CategoriasService } from './categorias.service';
import { CategoriasController } from './categorias.controller';
import { categoriasProviders } from './categorias.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [CategoriasController],
  providers: [CategoriasService, ...categoriasProviders],
  exports: [...categoriasProviders],
})
export class CategoriasModule {}
