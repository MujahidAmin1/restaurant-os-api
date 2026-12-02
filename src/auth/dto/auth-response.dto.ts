import { ApiProperty } from '@nestjs/swagger';
import { Role } from '../role.enum';

export class AuthUserDto {
  @ApiProperty({ example: 1 })
  sub!: number;

  @ApiProperty({ example: 'cashier@restaurant.com' })
  email!: string;

  @ApiProperty({ enum: Role, example: Role.CASHIER })
  role!: Role;
}

export class AuthResponseDto {
  @ApiProperty({
    example: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...',
    description: 'JWT access token. Use it as Bearer authentication.',
  })
  accessToken!: string;

  @ApiProperty({ type: AuthUserDto })
  user!: AuthUserDto;
}
