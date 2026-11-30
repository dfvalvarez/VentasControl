import { Module } from '@nestjs/common';
import { DatabaseModule } from '../../database/database.module';
import { PerfilesService } from './perfiles.service';
import { PerfilesController } from './perfiles.controller';
import { perfilesProviders } from './perfiles.providers';

@Module({
  imports: [DatabaseModule],
  controllers: [PerfilesController],
  providers: [PerfilesService, ...perfilesProviders],
  exports: [...perfilesProviders],
})
export class PerfilesModule {}
