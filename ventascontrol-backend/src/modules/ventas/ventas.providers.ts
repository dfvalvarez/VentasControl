import { DataSource } from 'typeorm';
import { Venta } from './entities/venta.entity';

export const ventasProviders = [
  {
    provide: 'VENTA_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Venta),
    inject: ['DATABASE_CONNECTION_PG'],
  },
];
