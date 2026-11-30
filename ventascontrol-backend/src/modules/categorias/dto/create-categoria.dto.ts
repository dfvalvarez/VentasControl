import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsOptional, IsString, MaxLength } from 'class-validator';

export class CreateCategoriaDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @ApiProperty({ example: 'Bebidas', maxLength: 100 })
  nombre: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'Agua, jugos y bebidas', nullable: true })
  descripcion?: string;
}

