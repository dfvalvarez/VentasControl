import { Entity, PrimaryGeneratedColumn, Column, OneToOne } from 'typeorm';
import { Usuario } from '../../usuarios/entities/usuario.entity';

@Entity('perfiles')
export class Perfil {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ nullable: true })
  telefono: string;

  @Column({ nullable: true })
  direccion: string;

  @Column({ nullable: true })
  fotoUrl: string;

  // Lado inverso: no lleva JoinColumn, solo declara el mappedBy (usuario.perfil)
  @OneToOne(() => Usuario, (usuario) => usuario.perfil)
  usuario: Usuario;
}
