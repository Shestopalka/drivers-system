import {
  IsEmail,
  IsNotEmpty,
  IsPhoneNumber,
  MaxLength,
  MinLength,
} from 'class-validator';

export class RegDto {
  @IsNotEmpty()
  @IsEmail()
  email: string;

  @IsNotEmpty()
  @MinLength(8)
  @MaxLength(30)
  password: string;

  @IsNotEmpty()
  @MinLength(3)
  @MaxLength(20)
  username: string;

  @IsPhoneNumber('UA', { message: 'Невірний номер телефону!' })
  phone: string;

  isDriver?: boolean;
}
