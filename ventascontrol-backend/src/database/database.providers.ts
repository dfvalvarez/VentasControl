import { DataSource } from 'typeorm';
import { ConfigService } from '../config/config.service';
import { ConfigKey } from '../config/config.key';

import { Usuario } from '../modules/usuarios/entities/usuario.entity';
import { Perfil } from '../modules/perfiles/entities/perfil.entity';
import { Categoria } from '../modules/categorias/entities/categoria.entity';
import { Producto } from '../modules/productos/entities/producto.entity';
import { Venta } from '../modules/ventas/entities/venta.entity';
import { DetalleVenta } from '../modules/detalle-ventas/entities/detalle-venta.entity';

export const databaseProviders = [
  {
    provide: 'DATABASE_CONNECTION_PG',
    inject: [ConfigService],
    useFactory: async (configService: ConfigService) => {
      const dataSource = new DataSource({
        type: 'postgres',
        host: configService.get(ConfigKey.DATABASE_HOST) || 'localhost',
        port: parseInt(configService.get(ConfigKey.DATABASE_PORT), 10) || 5432,
        username: configService.get(ConfigKey.DATABASE_USER) || 'root',
        password: configService.get(ConfigKey.DATABASE_PASSWORD),
        database: configService.get(ConfigKey.DATABASE_NAME),
        entities: [Usuario, Perfil, Categoria, Producto, Venta, DetalleVenta],
        synchronize: false, // OJO: en false porque el control de la BDD se hace con migraciones
      });

      return dataSource.initialize();
    },
  },
];
