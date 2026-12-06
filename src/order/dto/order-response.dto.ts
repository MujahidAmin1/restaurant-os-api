import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';
import { MenuResponseDto } from '../../kitchen/dto/menu-response.dto';

export class OrderItemResponseDto {
  @ApiProperty({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440001',
  })
  id!: string;

  @ApiProperty({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  orderId!: string;

  @ApiProperty({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440002',
  })
  menuId!: string;

  @ApiProperty({ example: 2 })
  quantity!: number;

  @ApiProperty({
    type: String,
    example: '2500.00',
    description: 'Unit price serialized from Decimal(12, 2).',
  })
  unitPrice!: string;

  @ApiProperty({
    type: String,
    example: '5000.00',
    description: 'Line-item subtotal serialized from Decimal(12, 2).',
  })
  subtotal!: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-12-06T14:00:00.000Z',
  })
  createdAt!: Date;

  @ApiPropertyOptional({ type: () => MenuResponseDto })
  menu?: MenuResponseDto;
}

export class OrderResponseDto {
  @ApiProperty({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id!: string;

  @ApiPropertyOptional({ nullable: true, example: 4 })
  customerSeatNo!: number | null;

  @ApiPropertyOptional({ nullable: true, example: 'Amina' })
  customerName!: string | null;

  @ApiProperty({
    type: String,
    example: '5000.00',
    description: 'Total order cost serialized from Decimal(12, 2).',
  })
  cost!: string;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-12-06T14:00:00.000Z',
  })
  orderedAt!: Date;

  @ApiProperty({ example: false })
  hasServed!: boolean;
}

export class OrderWithItemsResponseDto extends OrderResponseDto {
  @ApiProperty({ type: () => [OrderItemResponseDto] })
  items!: OrderItemResponseDto[];
}

