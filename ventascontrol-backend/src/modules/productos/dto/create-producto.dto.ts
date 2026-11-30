import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { Transform } from 'class-transformer';
import { IsBoolean, IsUrl, IsInt, IsNotEmpty, IsNumber, IsOptional, IsString, Matches, Max, MaxLength, Min } from 'class-validator';

export class CreateProductoDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(150)
  @Matches(/\S/, { message: 'El nombre no puede contener solo espacios' })
  @ApiProperty({ example: 'Agua', maxLength: 150 })
  nombre: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'Botella de agua de 500 ml', nullable: true })
  descripcion?: string;

  @IsNumber({ maxDecimalPlaces: 2 })
  @Min(0)
  @Max(99999999.99)
  @ApiProperty({ example: 0.75, minimum: 0, maximum: 99999999.99, multipleOf: 0.01 })
  precio: number;

  @IsInt()
  @Min(0)
  @Max(2147483647)
  @IsOptional()
  @ApiPropertyOptional({ example: 20, minimum: 0, default: 0 })
  stock?: number;

  @IsInt()
  @Min(1)
  @IsNotEmpty()
  @ApiProperty({ example: 2, minimum: 1, description: 'ID de una categoría existente' })
  categoriaId: number;

  @Transform(({ value }) => typeof value === 'string' ? value.trim() || null : value)
  @IsOptional()
  @IsUrl({ protocols: ['http', 'https'], require_protocol: true, require_tld: false })
  @MaxLength(250)
  @ApiPropertyOptional({ example: 'https://ejemplo.com/agua.jpg', maxLength: 250, nullable: true, description: 'URL HTTP o HTTPS de la imagen' })
  image?: string;

  @IsBoolean()
  @IsOptional()
  @ApiPropertyOptional({ example: true, default: true, description: 'Indica si el producto está activo' })
  estado?: boolean;
}
