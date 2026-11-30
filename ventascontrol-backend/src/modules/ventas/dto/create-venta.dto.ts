import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, Min } from 'class-validator';

export class CreateVentaDto {
  @IsNumber()
  @Min(0)
  @ApiProperty({ example: 1.50, minimum: 0 })
  total: number;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty({ example: 1, description: 'ID del usuario que registra la venta' })
  usuarioId: number;
}

