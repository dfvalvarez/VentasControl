import { DataSource } from 'typeorm';
import { Usuario } from './entities/usuario.entity';

export const usuariosProviders = [
  {
    provide: 'USUARIO_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Usuario),
    inject: ['DATABASE_CONNECTION_PG'],
  },
];
