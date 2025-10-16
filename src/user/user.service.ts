import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { User } from './entities/user.entity';
import { Repository } from 'typeorm';
import { Address } from './entities/address.entity';
// import { Order } from 'src/order/order.entity';

@Injectable()
export class userService {
  constructor(
    @InjectRepository(User) private userRepo: Repository<User>,
    @InjectRepository(Address) private addressRepo: Repository<Address>,
  ) {}

  async createUser(user: any, address: any): Promise<any> {
    const userObj = this.userRepo.create(user);
    await this.userRepo.save(userObj);
    const addressObj = this.addressRepo.create({ ...address, user: userObj });
    await this.addressRepo.save(addressObj);
    console.log('postuser', userObj, addressObj);
    return userObj;
  }

  async getUser(id: number) {
    return await this.userRepo.findOne({
      where: { id },
      relations: ['address'],
    });
  }

  async getAddress(id: number) {
    return await this.addressRepo.findOne({
      where: { id },
      relations: ['user'],
    });
  }

  async getUserOrders(id: number) {
    return await this.userRepo.findOne({
      where: { id },
      relations: ['orders', 'orders.products', 'orders.products.category'],
    });
  }
}
