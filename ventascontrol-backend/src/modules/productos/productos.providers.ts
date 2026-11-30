import { DataSource } from 'typeorm';
import { Producto } from './entities/producto.entity';

export const productosProviders = [
  {
    provide: 'PRODUCTO_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(Producto),
    inject: ['DATABASE_CONNECTION_PG'],
  },
];
