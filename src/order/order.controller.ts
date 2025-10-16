/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Body, Controller, Get, Param, Post } from '@nestjs/common';

import { OrderService } from './order.service';

@Controller('/orders')
export class OrderController {
  constructor(private orderService: OrderService) {}

  @Post()
  async createOrder(@Body() body) {
    return await this.orderService.createOrder(body);
  }

  @Get(':id')
  async getOrder(@Param('id') id) {
    return await this.orderService.getOrder(id);
  }

  @Get('user/:id')
  async getUserOrders(@Param('id') id) {
    return await this.orderService.getUserOrder(id);
  }
}
