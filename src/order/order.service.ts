import { Injectable, NotFoundException } from '@nestjs/common';
import { CreateOrderDto } from './dto/create-order.dto';
import { Prisma } from '../generated/prisma/browser';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class OrderService {
  constructor(private readonly prisma: PrismaService) {}

  async createOrder(createOrderDto: CreateOrderDto) {
    const menuIds = createOrderDto.items.map((item) => item.menuId);

    const existingMenus = await this.prisma.menu.findMany({
      where: {
        id: {
          in: menuIds,
        },
      },
    });

    if (existingMenus.length !== new Set(menuIds).size) {
      throw new NotFoundException('One or more menu items do not exist');
    }

    // Create a lookup map for easy access to menu prices
    const menuMap = new Map(existingMenus.map((menu) => [menu.id, menu]));

    const itemsData = createOrderDto.items.map((item) => {
      const menu = menuMap.get(item.menuId)!;

      const unitPrice = menu.price;
      const subtotal = unitPrice.mul(item.quantity);

      return {
        menuId: item.menuId,
        quantity: item.quantity,
        unitPrice,
        subtotal,
      };
    });

    // Calculate the total order cost
    const totalCost = itemsData.reduce(
      (sum, item) => sum.plus(item.subtotal),
      new Prisma.Decimal(0),
    );

    // Create order and its associated items
    return this.prisma.order.create({
      data: {
        customerName: createOrderDto.customerName,
        customerSeatNo: createOrderDto.customerSeatNo,
        cost: totalCost,
        payments: {
          create: {
            amount: totalCost,
            mode: createOrderDto.paymentMethod,
          },
        },

        items: {
          create: itemsData,
        },
      },
      include: {
        items: {
          include: {
            menu: true,
          },
        },
      },
    });
  }

  async findAll() {
    return this.prisma.order.findMany({
      orderBy: {
        orderedAt: 'asc',
      },
    });
  }

  async findOne(orderId: string) {
    const order = await this.prisma.order.findUnique({
      where: { id: orderId },
    });
    return order;
  }

  async updateOrderStatusToServed(orderId: string) {
    await this.prisma.order.update({
      where: { id: orderId },
      data: { hasServed: true },
    });
  }
}
