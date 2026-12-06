import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class MenuResponseDto {
  @ApiProperty({
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  id!: string;

  @ApiProperty({ example: 'Jollof Rice' })
  foodName!: string;

  @ApiPropertyOptional({
    nullable: true,
    example: 'Smoky party jollof rice served with fried plantain.',
  })
  description!: string | null;

  @ApiPropertyOptional({
    nullable: true,
    example: 'https://example.com/images/jollof-rice.jpg',
  })
  imageUrl!: string | null;

  @ApiProperty({
    example: 15,
    description: 'Preparation time in minutes.',
  })
  prepTime!: number;

  @ApiProperty({
    type: String,
    example: '2500.00',
    description: 'Menu item price serialized from Decimal(12, 2).',
  })
  price!: string;

  @ApiProperty({ example: true })
  isAvailable!: boolean;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-12-06T14:00:00.000Z',
  })
  createdAt!: Date;

  @ApiProperty({
    type: String,
    format: 'date-time',
    example: '2026-12-06T14:00:00.000Z',
  })
  updatedAt!: Date;
}
