import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { Usuario } from './entities/usuario.entity';
import { CreateUsuarioDto } from './dto/create-usuario.dto';
import { UpdateUsuarioDto } from './dto/update-usuario.dto';

@Injectable()
export class UsuariosService {
  constructor(
    @Inject('USUARIO_REPOSITORY')
    private readonly usuarioRepository: Repository<Usuario>,
  ) {}

  async create(createUsuarioDto: CreateUsuarioDto) {
    const { perfilId, ...rest } = createUsuarioDto;
    const hashedPassword = await bcrypt.hash(rest.password, 10);
    const usuario = this.usuarioRepository.create({
      ...rest,
      password: hashedPassword,
      ...(perfilId ? { perfil: { id: perfilId } as any } : {}),
    });
    return this.usuarioRepository.save(usuario);
  }

  findAll() {
    return this.usuarioRepository.find({ relations: ['perfil'] });
  }

  async findOne(id: number) {
    const usuario = await this.usuarioRepository.findOne({
      where: { id },
      relations: ['perfil'],
    });
    if (!usuario) {
      throw new NotFoundException(`Usuario con id ${id} no encontrado`);
    }
    return usuario;
  }

  // Usado por AuthService para el login (necesita el password, por eso es explicito)
  findByEmail(email: string) {
    return this.usuarioRepository.findOne({ where: { email } });
  }

  async update(id: number, updateUsuarioDto: UpdateUsuarioDto) {
    const usuario = await this.findOne(id);
    const { perfilId, ...rest } = updateUsuarioDto;
    if (rest.password) {
      rest.password = await bcrypt.hash(rest.password, 10);
    }
    Object.assign(usuario, rest);
    if (perfilId) {
      usuario.perfil = { id: perfilId } as any;
    }
    return this.usuarioRepository.save(usuario);
  }

  async remove(id: number) {
    const usuario = await this.findOne(id);
    return this.usuarioRepository.remove(usuario);
  }
}
