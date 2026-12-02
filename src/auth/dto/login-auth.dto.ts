import { IsEmail, IsString, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class LoginAuthDto {
  @ApiProperty({ example: 'cashier@restaurant.com' })
  @IsEmail()
  email!: string;

  @ApiProperty({ example: 'strong-password', format: 'password' })
  @IsString()
  @MinLength(1)
  password!: string;
}
