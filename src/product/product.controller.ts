import { Body, Controller, Post, Get, Param } from '@nestjs/common';

import { ProductService } from './product.service';

@Controller('products')
export class ProductController {
  constructor(private productService: ProductService) {}
  @Post()
  async createProduct(@Body() body): Promise<any> {
    return await this.productService.createProduct(body);
  }

  @Get(':id')
  async getProduct(@Param('id') id) {
    return await this.productService.getProduct(id);
  }

  @Get('orders/:id')
  async getProductOrders(@Param('id') id) {
    return await this.productService.getOrdersPerProduct(id);
  }
}
