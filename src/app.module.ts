import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './user/entities/user.entity';
import { Address } from './user/entities/address.entity';
import { UserModule } from './user/user.module';
import { Order } from './order/order.entity';
import { OrderModule } from './order/order.module';
import { Product } from './product/product.entity';
import { ProductModule } from './product/product.module';
import { Category } from './category/category.entity';

@Module({
  imports: [
    TypeOrmModule.forRoot({
      //initialize database with tables
      type: 'mysql',
      host: 'localhost',
      port: 3306,
      username: 'root',
      password: 'IndiumSql@135',
      database: 'nest_test',
      synchronize: true,
      entities: [User, Address, Order, Product, Category],
    }),
    UserModule,
    OrderModule,
    ProductModule,
    //TypeOrmModule.forFeature([User]), // make modules available in app module context
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
