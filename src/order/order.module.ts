import { Module } from '@nestjs/common';
import { Order } from './order.entity';
import { TypeOrmModule } from '@nestjs/typeorm';
import { OrderService } from './order.service';
import { OrderController } from './order.controller';
import { ProductModule } from 'src/product/product.module';
//import { ProductService } from 'src/product/product.service';

@Module({
  imports: [TypeOrmModule.forFeature([Order]), ProductModule],
  providers: [OrderService],
  controllers: [OrderController],
})
export class OrderModule {}
