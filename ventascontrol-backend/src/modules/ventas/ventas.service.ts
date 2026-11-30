import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { Venta } from './entities/venta.entity';
import { CreateVentaDto } from './dto/create-venta.dto';
import { UpdateVentaDto } from './dto/update-venta.dto';

@Injectable()
export class VentasService {
  constructor(
    @Inject('VENTA_REPOSITORY')
    private readonly ventaRepository: Repository<Venta>,
  ) {}

  create(createVentaDto: CreateVentaDto) {
    const { usuarioId, ...rest } = createVentaDto;
    const venta = this.ventaRepository.create({
      ...rest,
      usuario: { id: usuarioId } as any,
    });
    return this.ventaRepository.save(venta);
  }

  findAll() {
    return this.ventaRepository.find({
      relations: ['usuario', 'detalleVentas', 'detalleVentas.producto'],
    });
  }

  async findOne(id: number) {
    const venta = await this.ventaRepository.findOne({
      where: { id },
      relations: ['usuario', 'detalleVentas', 'detalleVentas.producto'],
    });
    if (!venta) {
      throw new NotFoundException(`Venta con id ${id} no encontrada`);
    }
    return venta;
  }

  async update(id: number, updateVentaDto: UpdateVentaDto) {
    const venta = await this.findOne(id);
    const { usuarioId, ...rest } = updateVentaDto;
    Object.assign(venta, rest);
    if (usuarioId) {
      venta.usuario = { id: usuarioId } as any;
    }
    return this.ventaRepository.save(venta);
  }

  async remove(id: number) {
    const venta = await this.findOne(id);
    return this.ventaRepository.remove(venta);
  }
}
