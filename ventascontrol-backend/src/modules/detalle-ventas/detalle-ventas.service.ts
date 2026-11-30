import { Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Repository } from 'typeorm';
import { DetalleVenta } from './entities/detalle-venta.entity';
import { CreateDetalleVentaDto } from './dto/create-detalle-venta.dto';
import { UpdateDetalleVentaDto } from './dto/update-detalle-venta.dto';

@Injectable()
export class DetalleVentasService {
  constructor(
    @Inject('DETALLE_VENTA_REPOSITORY')
    private readonly detalleVentaRepository: Repository<DetalleVenta>,
  ) {}

  create(createDetalleVentaDto: CreateDetalleVentaDto) {
    const { ventaId, productoId, ...rest } = createDetalleVentaDto;
    const detalle = this.detalleVentaRepository.create({
      ...rest,
      venta: { id: ventaId } as any,
      producto: { id: productoId } as any,
    });
    return this.detalleVentaRepository.save(detalle);
  }

  findAll() {
    return this.detalleVentaRepository.find({ relations: ['venta', 'producto'] });
  }

  async findOne(id: number) {
    const detalle = await this.detalleVentaRepository.findOne({
      where: { id },
      relations: ['venta', 'producto'],
    });
    if (!detalle) {
      throw new NotFoundException(`Detalle de venta con id ${id} no encontrado`);
    }
    return detalle;
  }

  async update(id: number, updateDetalleVentaDto: UpdateDetalleVentaDto) {
    const detalle = await this.findOne(id);
    const { ventaId, productoId, ...rest } = updateDetalleVentaDto;
    Object.assign(detalle, rest);
    if (ventaId) detalle.venta = { id: ventaId } as any;
    if (productoId) detalle.producto = { id: productoId } as any;
    return this.detalleVentaRepository.save(detalle);
  }

  async remove(id: number) {
    const detalle = await this.findOne(id);
    return this.detalleVentaRepository.remove(detalle);
  }
}
