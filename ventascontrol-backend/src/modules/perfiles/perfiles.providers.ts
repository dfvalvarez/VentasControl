import { DataSource } from 'typeorm';
import { Perfil } from './entities/perfil.entity';

export const perfilesProviders = [
  {
    provide: 'PERFIL_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Perfil),
    inject: ['DATABASE_CONNECTION_PG'],
  },
];
