import { Injectable } from '@nestjs/common';
import { CreateMenuDto } from './dto/create-kitchen.dto';
import { UpdateKitchenDto } from './dto/update-kitchen.dto';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class KitchenService {
  constructor(private readonly prisma: PrismaService) {}

  async create(CreateMenuDto: CreateMenuDto) {
    const menu = await this.prisma.menu.create({
      data: CreateMenuDto,
    });
    return menu;
  }

  async findAll(sortOrder: 'asc' | 'desc' = 'desc') {
    const menus = await this.prisma.menu.findMany({
      orderBy: {
        isAvailable: 'asc',
        createdAt: sortOrder,
      },
    });
    if (!menus) return 'No menu items right now';
    return menus;
  }

  async findOne(menuId: string) {
    const menuItem = await this.prisma.menu.findFirst({
      where: { id: menuId },
    });
    if (!menuItem) return 'menu item doesnt exist';
    return menuItem;
  }

  async update(menuId: string, updateKitchenDto: UpdateKitchenDto) {
    const menuide = await this.prisma.menu.findFirst({
      where: { id: menuId },
    });
    if (!menuide) return 'item you are trying to update does not exist';

    const menuItem = await this.prisma.menu.update({
      where: { id: menuide?.id },
      data: updateKitchenDto,
    });
    return menuItem;
  }

  async remove(menuId: string) {
    const menuide = await this.prisma.menu.findFirst({
      where: { id: menuId },
    });
    if (!menuide) return 'item you are trying to delete does not exist';
    await this.prisma.menu.delete({
      where: { id: menuide.id },
    });
    return 'Item deleted successfully';
  }

  async removeAll() {
    await this.prisma.menu.deleteMany({});
    return 'All menu items deleted successfully';
  }
}
