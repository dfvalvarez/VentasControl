import { Exclude } from 'class-transformer';
import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  OneToOne,
  JoinColumn,
  OneToMany,
} from 'typeorm';
import { Perfil } from '../../perfiles/entities/perfil.entity';
import { Venta } from '../../ventas/entities/venta.entity';

export enum RolUsuario {
  ADMINISTRADOR = 'administrador',
  VENDEDOR = 'vendedor',
}

@Entity('usuarios')
export class Usuario {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ length: 100 })
  nombre: string;

  @Column({ unique: true })
  email: string;

  @Column()
  @Exclude()
  password: string;

  @Column({ type: 'enum', enum: RolUsuario, default: RolUsuario.VENDEDOR })
  rol: RolUsuario;

  // Relacion 1 a 1: un usuario tiene un perfil.
  // El JoinColumn (y por lo tanto la columna perfilId) vive en esta tabla.
  @OneToOne(() => Perfil, (perfil) => perfil.usuario, { cascade: true })
  @JoinColumn({ name: 'perfil_id' })
  perfil: Perfil;

  // Relacion 1 a N: un usuario (vendedor) realiza muchas ventas
  @OneToMany(() => Venta, (venta) => venta.usuario)
  ventas: Venta[];
}

