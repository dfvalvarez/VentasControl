import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import {
  IsEmail,
  IsEnum,
  IsInt,
  IsNotEmpty,
  IsOptional,
  MaxLength,
  MinLength,
} from 'class-validator';
import { RolUsuario } from '../entities/usuario.entity';

export class CreateUsuarioDto {
  @IsNotEmpty()
  @ApiProperty({ example: 'Estudiante' })
  nombre: string;

  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ example: 'estudiante@example.com', format: 'email' })
  email: string;

  @MinLength(6)
  @MaxLength(25)
  @IsNotEmpty()
  @ApiProperty({ example: 'Prueba123', minLength: 6, maxLength: 25, writeOnly: true })
  password: string;

  @IsEnum(RolUsuario)
  @IsOptional()
  @ApiPropertyOptional({ enum: RolUsuario, default: RolUsuario.VENDEDOR })
  rol?: RolUsuario;

  // Vincula un perfil ya creado (relacion 1 a 1)
  @IsInt()
  @IsOptional()
  @ApiPropertyOptional({ example: 1, description: 'ID de un perfil existente' })
  perfilId?: number;
}


