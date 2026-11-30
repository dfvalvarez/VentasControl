import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  ManyToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Categoria } from '../../categorias/entities/categoria.entity';
import { DetalleVenta } from '../../detalle-ventas/entities/detalle-venta.entity';

@Entity('productos')
export class Producto {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 150 })
  nombre: string;

  @Column({ type: 'text', nullable: true })
  descripcion: string;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  precio: number;

  @Column({ default: 0 })
  stock: number;

  @Column({ type: 'varchar', length: 250, nullable: true })
  image: string;

  @Column({ type: 'boolean', default: true })
  estado: boolean;

  // Relacion N a 1: muchos productos pertenecen a una categoria
  @ManyToOne(() => Categoria, (categoria) => categoria.productos)
  @JoinColumn({ name: 'categoria_id' })
  categoria: Categoria;

  // Un producto aparece en muchos detalles de venta (relacion N a M con Venta,
  // materializada mediante la tabla intermedia personalizada DetalleVenta)
  @OneToMany(() => DetalleVenta, (detalle) => detalle.producto)
  detalleVentas: DetalleVenta[];
}

