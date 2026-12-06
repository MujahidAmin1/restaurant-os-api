import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { IsOptional, IsString } from 'class-validator';
import { PaymentMode } from '../../generated/prisma/browser';

export class CreateOrderItemDto {
  @ApiProperty({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440002',
  })
  menuId!: string;

  @ApiProperty({ example: 2, minimum: 1 })
  quantity!: number;
}

export class CreateOrderDto {
  @ApiProperty({ example: 4 })
  @IsString()
  customerSeatNo!: number;

  @ApiPropertyOptional({ example: 'Amina' })
  @IsString()
  @IsOptional()
  customerName?: string;

  @ApiProperty({ type: () => [CreateOrderItemDto] })
  @IsString()
  items!: CreateOrderItemDto[];

  @ApiProperty({ enum: PaymentMode, example: PaymentMode.CASH })
  paymentMethod!: PaymentMode;
}
