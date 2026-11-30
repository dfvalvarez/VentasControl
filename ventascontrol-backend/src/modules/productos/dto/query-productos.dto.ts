import { ApiPropertyOptional } from '@nestjs/swagger';
import { Transform, Type } from 'class-transformer';
import { IsIn, IsInt, IsOptional, IsString, Max, MaxLength, Min } from 'class-validator';

export class QueryProductosDto {
  @ApiPropertyOptional({ description: 'Texto para buscar en nombre y descripción', maxLength: 150 })
  @Transform(({ value }) => typeof value === 'string' ? value.trim() : value)
  @IsString()
  @MaxLength(150)
  @IsOptional()
  q?: string;

  @ApiPropertyOptional({ default: 1, minimum: 1, maximum: 1000000 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(1000000)
  page = 1;

  @ApiPropertyOptional({ default: 10, minimum: 1, maximum: 100 })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @Max(100)
  limit = 10;

  @ApiPropertyOptional({ enum: ['ASC', 'DESC'], default: 'ASC' })
  @Transform(({ value }) => typeof value === 'string' ? value.toUpperCase() : value)
  @IsIn(['ASC', 'DESC'])
  sort: 'ASC' | 'DESC' = 'ASC';

  @ApiPropertyOptional({ enum: ['id', 'nombre', 'precio', 'stock', 'categoria', 'estado'], default: 'precio' })
  @IsIn(['id', 'nombre', 'precio', 'stock', 'categoria', 'estado'])
  sortBy: 'id' | 'nombre' | 'precio' | 'stock' | 'categoria' | 'estado' = 'precio';

  @ApiPropertyOptional({ minimum: 1, description: 'Filtra por categoría' })
  @Type(() => Number)
  @IsInt()
  @Min(1)
  @IsOptional()
  categoriaId?: number;

  @ApiPropertyOptional({ enum: ['true', 'false'], description: 'Filtra productos activos o inactivos' })
  @IsIn(['true', 'false'])
  @IsOptional()
  estado?: 'true' | 'false';
}
