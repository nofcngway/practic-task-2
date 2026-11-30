import { ApiProperty } from '@nestjs/swagger';
import {
  IsEmail,
  IsNotEmpty,
  IsString,
  MaxLength,
  MinLength,
} from 'class-validator';

export class SignupDto {
  @ApiProperty({
    description: 'Имя пользователя',
    example: 'Патрик',
    maxLength: 20,
  })
  @IsString({ message: 'Имя должно быть строкой' })
  @IsNotEmpty({ message: 'Имя обязательно для заполнения' })
  @MaxLength(20, { message: 'Имя не должно превышать 20-и символов' })
  name: string;

  @ApiProperty({
    description: 'Почтовый адрес',
    example: 'patrick@example.com',
  })
  @IsString({ message: 'Почта должна быть строкой' })
  @IsNotEmpty({ message: 'Почта обязательна для заполнения' })
  @IsEmail({}, { message: 'Неккоректный формат почты' })
  email: string;

  @ApiProperty({
    description: 'Пароль',
    example: 'qwerty',
    minLength: 6,
    maxLength: 20,
  })
  @IsString({ message: 'Почта должна быть строкой' })
  @IsNotEmpty({ message: 'Почта обязательна для заполнения' })
  @MinLength(6, { message: 'Пароль должен содержать не менее 6-и символов' })
  @MaxLength(20, { message: 'Пароль должен содержать не более 20-и символов' })
  password: string;
}
