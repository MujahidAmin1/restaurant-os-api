import { IsOptional, IsString, MinLength } from 'class-validator';
import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateMenuDto {
  @ApiProperty({ example: 'rice' })
  @IsString()
  foodName!: string;

  @ApiProperty({ example: 'white rice' })
  @IsString()
  @IsOptional()
  @MinLength(10)
  description!: string;

  @ApiPropertyOptional({ example: 'asasw2w2w' })
  @IsOptional()
  imageurl!: string;

  @ApiProperty({ example: 5 })
  prepTime!: number;

  @ApiProperty({ example: 12222 })
  price!: number;
}
