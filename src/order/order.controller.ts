import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  UseGuards,
} from '@nestjs/common';
import {
  ApiBadRequestResponse,
  ApiBody,
  ApiCreatedResponse,
  ApiNotFoundResponse,
  ApiOkResponse,
  ApiOperation,
  ApiParam,
  ApiTags,
} from '@nestjs/swagger';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import {
  OrderResponseDto,
  OrderWithItemsResponseDto,
} from './dto/order-response.dto';
import { Roles } from '../auth/decorators/roles.decorator';
import { Role } from '../auth/role.enum';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';

@Controller('order')
@ApiTags('Orders')
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({
    summary: 'Create an order',
    description:
      'Creates a new order from menu items, calculates unit prices and total cost, and returns the created order with its items.',
  })
  @ApiBody({ type: CreateOrderDto })
  @ApiCreatedResponse({
    description: 'Order created successfully.',
    type: OrderWithItemsResponseDto,
  })
  @ApiBadRequestResponse({ description: 'Invalid order request body.' })
  @ApiNotFoundResponse({
    description: 'One or more menu items do not exist.',
  })
  @Roles(Role.CASHIER)
  @UseGuards(JwtAuthGuard, RolesGuard)
  create(@Body() createOrderDto: CreateOrderDto) {
    return this.orderService.createOrder(createOrderDto);
  }

  @Get()
  @ApiOperation({
    summary: 'List all orders',
    description: 'Retrieves all orders ordered by orderedAt ascending.',
  })
  @ApiOkResponse({
    description: 'List of orders retrieved successfully.',
    type: OrderResponseDto,
    isArray: true,
  })
  @UseGuards(JwtAuthGuard)
  findAll() {
    return this.orderService.findAll();
  }

  @Get(':id')
  @ApiOperation({
    summary: 'Get an order by ID',
    description: 'Retrieves a single order by its UUID.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the order.',
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOkResponse({
    description: 'Order retrieved successfully (or null if not found).',
    type: OrderResponseDto,
  })
  @UseGuards(JwtAuthGuard)
  findOne(@Param('id') id: string) {
    return this.orderService.findOne(id);
  }

  @Patch(':id/serve')
  @ApiOperation({
    summary: 'Mark an order as served',
    description: 'Updates the order status so that hasServed is set to true.',
  })
  @ApiParam({
    name: 'id',
    description: 'UUID of the order to mark as served.',
    format: 'uuid',
    example: '550e8400-e29b-41d4-a716-446655440000',
  })
  @ApiOkResponse({ description: 'Order marked as served.' })
  @UseGuards(JwtAuthGuard)
  markAsServed(@Param('id') id: string) {
    return this.orderService.updateOrderStatusToServed(id);
  }
}
