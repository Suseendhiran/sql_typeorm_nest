import { Injectable } from '@nestjs/common';
import {
  Column,
  Entity,
  OneToOne,
  PrimaryGeneratedColumn,
  JoinColumn,
} from 'typeorm';
import { User } from './user.entity';

@Injectable()
@Entity('addresses')
export class Address {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  state: string;

  @OneToOne(() => User, (user) => user.address, { onDelete: 'CASCADE' }) //if user deleted, delete address
  @JoinColumn() //to store user id in address table, no need to add reference in both entities,
  // typeorm can populate user details in address and address details in user
  user: User;
}
