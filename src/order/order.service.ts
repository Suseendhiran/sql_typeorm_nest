/* eslint-disable @typescript-eslint/no-unsafe-member-access */
/* eslint-disable @typescript-eslint/no-unsafe-assignment */
import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Order } from './order.entity';
import { Repository } from 'typeorm';

import { ProductService } from 'src/product/product.service';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order) private orderRepo: Repository<Order>,
    private productService: ProductService,
  ) {}

  async createOrder(order: any) {
    const orderObject = this.orderRepo.create({});
    const products = await this.productService.getProductsByIds(order.products);
    orderObject.user = order.user;
    orderObject.products = products;
    //orderObject.products = products;
    return await this.orderRepo.save(orderObject);
  }

  async getOrder(id: number) {
    return await this.orderRepo.find({
      where: { id: id },
      relations: ['user', 'products', 'products.category'], //products.category --> if we want category in product details
    });
  }

  async getUserOrder(userId: any) {
    const userOrders = await this.orderRepo.find({
      where: { user: { id: userId } },
      relations: ['user'],
    });
    console.log('orderservice', userId, userOrders);
    return userOrders;
  }
}
