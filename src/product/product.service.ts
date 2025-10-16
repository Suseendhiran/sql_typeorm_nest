import { Injectable } from '@nestjs/common';
import { In, Repository } from 'typeorm';
import { Product } from './product.entity';
import { InjectRepository } from '@nestjs/typeorm';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product) private productRepo: Repository<Product>,
  ) {}
  async createProduct(request): Promise<any> {
    const product = this.productRepo.create(request);
    return await this.productRepo.save(product);
  }
  async getProductsByIds(Ids) {
    return await this.productRepo.find({
      where: {
        id: In(Ids),
      },
      relations: ['category'],
    });
  }
  async getOrdersPerProduct(id: number) {
    const productOrders = await this.productRepo.findOne({
      where: { id },
      relations: ['orders'],
    });
    return productOrders;
    // return {
    //   ...productOrders,
    //   totalOrder: productOrders.orders.length,
    // };
  }

  async getProduct(id: number) {
    return await this.productRepo.find({
      where: { id },
      relations: ['category'],
    });
  }
}
