import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsEmail, IsNotEmpty, MaxLength, MinLength } from 'class-validator';
import { User } from '../interfaces/user.interface';

export class LoginAuthDto implements User {
  @IsEmail()
  @IsNotEmpty()
  @ApiProperty({ example: 'estudiante@example.com', format: 'email' })
  email: string;

  @MinLength(6)
  @MaxLength(25)
  @IsNotEmpty()
  @ApiProperty({ example: 'Prueba123', minLength: 6, maxLength: 25, writeOnly: true })
  password: string;
}

