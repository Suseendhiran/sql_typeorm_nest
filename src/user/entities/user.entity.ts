import { Injectable } from '@nestjs/common';
import {
  Column,
  Entity,
  OneToMany,
  OneToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Address } from './address.entity';
import { Order } from 'src/order/order.entity';

@Injectable()
@Entity('users') // we can give table name here, or it will create from class name User --> user, UserInfo --> user_info
export class User {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  age: number;

  @OneToOne(() => Address, (address) => address.user) //if no second parameter, user cant fetch address
  //@JoinColumn()
  address: Address;

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];
}
