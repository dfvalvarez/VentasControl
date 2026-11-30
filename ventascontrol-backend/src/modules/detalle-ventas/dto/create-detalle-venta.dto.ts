import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsInt, IsNotEmpty, IsNumber, Min } from 'class-validator';

// Este DTO es el que materializa la relacion N a M entre Venta y Producto:
// cada registro conecta un ventaId con un productoId.
export class CreateDetalleVentaDto {
  @IsInt()
  @Min(1)
  @ApiProperty({ example: 2, minimum: 1 })
  cantidad: number;

  @IsNumber()
  @Min(0)
  @ApiProperty({ example: 0.75, minimum: 0 })
  precioUnitario: number;

  @IsNumber()
  @Min(0)
  @ApiProperty({ example: 1.50, minimum: 0 })
  subtotal: number;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty({ example: 1 })
  ventaId: number;

  @IsInt()
  @IsNotEmpty()
  @ApiProperty({ example: 2 })
  productoId: number;
}

