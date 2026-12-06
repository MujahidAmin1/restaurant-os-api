import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiBody,
  ApiCreatedResponse,
  ApiForbiddenResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
  ApiUnauthorizedResponse,
} from '@nestjs/swagger';
import { KitchenService } from './kitchen.service';
import { CreateMenuDto } from './dto/create-kitchen.dto';
import { MenuResponseDto } from './dto/menu-response.dto';
import { UpdateKitchenDto } from './dto/update-kitchen.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/role.enum';
import { RolesGuard } from '../auth/guards/roles.guard';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';

@Controller('kitchen')
@ApiTags('Kitchen')
@ApiBearerAuth('access-token')
@ApiUnauthorizedResponse({
  description: 'Missing, invalid, or expired JWT bearer token.',
})
export class KitchenController {
  constructor(private readonly kitchenService: KitchenService) {}

  @Post('create-menu')
  @ApiOperation({
    summary: 'Create a menu item',
    description:
      'Creates a new menu item in the kitchen menu. Restricted to users with the KITCHENSTAFF role.',
  })
  @ApiBody({ type: CreateMenuDto })
  @ApiCreatedResponse({
    description: 'Menu item created successfully.',
    type: MenuResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid menu item request body.' })
  @ApiForbiddenResponse({
    description: 'Insufficient permissions. Requires KITCHENSTAFF role.',
  })
  @Roles(Role.KITCHENSTAFF)
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() createMenuDto: CreateMenuDto) {
    return this.kitchenService.create(createMenuDto);
  }

  @Get()
  @ApiOperation({
    summary: 'List all menu items',
    description:
      'Retrieves all menu items ordered by availability and creation date (descending). Requires a valid JWT.',
  })
  @ApiOkResponse({
    description:
      'List of menu items retrieved successfully (or a message if none exist).',
    type: MenuResponseDto,
    isArray: true,
  })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.kitchenService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get a menu item by ID',
    description:
      'Retrieves a single menu item by its UUID, or returns a not-found message if it does not exist. Requires a valid JWT.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the menu item.',
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOkResponse({
    description:
      'Menu item retrieved successfully, or a message indicating the menu item does not exist.',
    type: MenuResponseDto,
  })
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.kitchenService.findOne(id);
  }

  @Patch(':id')
  @ApiOperation({
    summary: 'Update a menu item',
    description:
      'Updates an existing menu item by its UUID, or returns a message if it does not exist. Requires a valid JWT.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the menu item to update.',
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiBody({ type: UpdateKitchenDto })
  @ApiOkResponse({
    description:
      'Menu item updated successfully, or a message indicating the item does not exist.',
    type: MenuResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid update payload.' })
  @UseGuards(JwtAuthGuard)
  update(@Param('id') id: string, @Body() updateKitchenDto: UpdateKitchenDto) {
    return this.kitchenService.update(id, updateKitchenDto);
  }

  @Delete(':id')
  @ApiOperation({
    summary: 'Delete a menu item',
    description: 'Deletes a menu item by its UUID. Requires a valid JWT.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the menu item to delete.',
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOkResponse({
    description:
      'Deletion confirmation message (or a notice if the item does not exist).',
    schema: {
      type: 'string',
      example: 'Item deleted successfully',
    },
  })
  @UseGuards(JwtAuthGuard)
  remove(@Param('id') id: string) {
    return this.kitchenService.remove(id);
  }
}
