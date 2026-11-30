import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsNotEmpty, IsString, Matches, MaxLength } from 'class-validator';
import { LoginAuthDto } from './login-auth.dto';

// Heredamos correo y contraseña como obligatorios, con sus validaciones.
export class RegisterAuthDto extends LoginAuthDto {
  @IsString()
  @IsNotEmpty()
  @MaxLength(100)
  @Matches(/\S/, { message: 'El nombre no puede contener solo espacios' })
  @ApiProperty({ example: 'Estudiante', maxLength: 100 })
  nombre: string;
}

