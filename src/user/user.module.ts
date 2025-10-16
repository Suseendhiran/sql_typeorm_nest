import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Address } from './entities/address.entity';
import { UserController } from './user.controller';
import { userService } from './user.service';
//import { OrderModule } from 'src/order/order.module';

@Module({
  imports: [TypeOrmModule.forFeature([User, Address])],
  controllers: [UserController],
  providers: [userService],
})
export class UserModule {}
