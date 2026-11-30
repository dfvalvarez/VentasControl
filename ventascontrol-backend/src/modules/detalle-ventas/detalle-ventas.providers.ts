import { DataSource } from 'typeorm';
import { DetalleVenta } from './entities/detalle-venta.entity';

export const detalleVentasProviders = [
  {
    provide: 'DETALLE_VENTA_REPOSITORY',
    useFactory: (dataSource: DataSource) => dataSource.getRepository(DetalleVenta),
    inject: ['DATABASE_CONNECTION_PG'],
  },
];
