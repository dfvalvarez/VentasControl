import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';

export class CreatePerfilDto {
  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: '0991234567' })
  telefono?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'Quito, Ecuador' })
  direccion?: string;

  @IsString()
  @IsOptional()
  @ApiPropertyOptional({ example: 'https://ejemplo.com/perfil.jpg' })
  fotoUrl?: string;
}

