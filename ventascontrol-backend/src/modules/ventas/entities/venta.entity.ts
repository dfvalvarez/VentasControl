import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
  CreateDateColumn,
} from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';
import { DetalleVenta } from '../../detalle-ventas/entities/detalle-venta.entity';

@Entity('ventas')
export class Venta {
  @PrimaryGeneratedColumn()
  id: number;

  @CreateDateColumn({ name: 'fecha' })
  fecha: Date;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  total: number;

  // Relacion N a 1: muchas ventas son realizadas por un usuario (vendedor)
  @ManyToOne(() => Usuario, (usuario) => usuario.ventas)
  @JoinColumn({ name: 'usuario_id' })
  usuario: Usuario;

  // Una venta tiene muchos detalles (relacion N a M con Producto,
  // materializada mediante la tabla intermedia personalizada DetalleVenta)
  @OneToMany(() => DetalleVenta, (detalle) => detalle.venta)
  detalleVentas: DetalleVenta[];
}
