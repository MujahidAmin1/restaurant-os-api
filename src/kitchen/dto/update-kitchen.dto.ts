import { PartialType } from '@nestjs/swagger';
import { CreateMenuDto } from './create-kitchen.dto';

export class UpdateKitchenDto extends PartialType(CreateMenuDto) {}
