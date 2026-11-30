import { BadRequestException, ConflictException, Inject, Injectable, NotFoundException } from '@nestjs/common';
import { Brackets, Repository } from 'typeorm';
import { Producto } from './entities/producto.entity';
import { Categoria } from '../categorias/entities/categoria.entity';
import { CreateProductoDto } from './dto/create-producto.dto';
import { UpdateProductoDto } from './dto/update-producto.dto';
import { QueryProductosDto } from './dto/query-productos.dto';

@Injectable()
export class ProductosService {
  constructor(
    @Inject('PRODUCTO_REPOSITORY')
    private readonly productoRepository: Repository<Producto>,
    @Inject('CATEGORIA_REPOSITORY')
    private readonly categoriaRepository: Repository<Categoria>,
  ) {}

  async create(createProductoDto: CreateProductoDto) {
    const { categoriaId, ...rest } = createProductoDto;
    const categoria = await this.buscarCategoria(categoriaId);
    const producto = this.productoRepository.create({ ...rest, categoria });
    const guardado = await this.productoRepository.save(producto);
    return this.findOne(guardado.id);
  }

  findAll() {
    return this.productoRepository.find({ relations: ['categoria'], order: { id: 'ASC' } });
  }

  async findPaginated(filtros: QueryProductosDto) {
    const builder = this.productoRepository.createQueryBuilder('producto')
      .leftJoinAndSelect('producto.categoria', 'categoria');

    if (filtros.q) {
      // Los parámetros evitan concatenar el texto del usuario al SQL.
      const texto = filtros.q.replace(/[\\%_]/g, '\\$&');
      builder.andWhere(new Brackets(query => {
        query.where('producto.nombre ILIKE :q', { q: `%${texto}%` })
          .orWhere('producto.descripcion ILIKE :q', { q: `%${texto}%` });
      }));
    }
    if (filtros.categoriaId !== undefined) builder.andWhere('categoria.id = :categoriaId', { categoriaId: filtros.categoriaId });
    if (filtros.estado !== undefined) builder.andWhere('producto.estado = :estado', { estado: filtros.estado === 'true' });

    const columnas = { id: 'producto.id', nombre: 'producto.nombre', precio: 'producto.precio',
      stock: 'producto.stock', categoria: 'categoria.nombre', estado: 'producto.estado' };
    builder.orderBy(columnas[filtros.sortBy], filtros.sort, 'NULLS LAST');
    if (filtros.sortBy !== 'id') builder.addOrderBy('producto.id', 'ASC');

    const total = await builder.getCount();
    const last_page = Math.ceil(total / filtros.limit);
    // Si borraron el último registro de una página, devolvemos la última página disponible.
    const page = Math.min(filtros.page, Math.max(1, last_page));
    const data = await builder.skip((page - 1) * filtros.limit).take(filtros.limit).getMany();
    return { data, total, page, last_page, limit: filtros.limit };
  }

  async findOne(id: number) {
    const producto = await this.productoRepository.findOne({ where: { id }, relations: ['categoria'] });
    if (!producto) throw new NotFoundException(`Producto con id ${id} no encontrado`);
    return producto;
  }

  async update(id: number, updateProductoDto: UpdateProductoDto) {
    const producto = await this.findOne(id);
    const { categoriaId, ...rest } = updateProductoDto;
    Object.assign(producto, rest);
    if (categoriaId !== undefined) producto.categoria = await this.buscarCategoria(categoriaId);
    await this.productoRepository.save(producto);
    return this.findOne(id);
  }

  async remove(id: number) {
    const producto = await this.productoRepository.findOne({ where: { id }, relations: ['detalleVentas'] });
    if (!producto) throw new NotFoundException(`Producto con id ${id} no encontrado`);
    if (producto.detalleVentas.length) {
      throw new ConflictException('No puedes eliminar un producto con ventas registradas; se conserva para mantener el historial.');
    }
    return this.productoRepository.remove(producto);
  }

  private async buscarCategoria(id: number): Promise<Categoria> {
    const categoria = await this.categoriaRepository.findOneBy({ id });
    if (!categoria) throw new BadRequestException('La categoría seleccionada ya no existe. Actualiza el listado.');
    return categoria;
  }
}

