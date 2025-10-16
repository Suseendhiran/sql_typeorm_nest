import { Injectable } from '@nestjs/common';
import { Product } from 'src/product/product.entity';
import { User } from 'src/user/entities/user.entity';
import {
  Entity,
  JoinColumn,
  JoinTable,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';
@Injectable()
@Entity('orders')
export class Order {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne(() => User)
  @JoinColumn({ name: 'user_id' }) //if we dont mention this, column name will be userId --> <column_name>+<Primary column of user>
  user: User;

  @ManyToMany(() => Product, (product) => product.orders)
  @JoinTable({
    name: 'orders_products', // optional, default join table name owningEntity(orders)+relatedEntity(products)+releatedEntity field orders_products_products
    // joinColumn: { name: 'order_id', referencedColumnName: 'id' }, //optional, default orderId
    // inverseJoinColumn: { name: 'product_id', referencedColumnName: 'id' },
  })
  products: Product[];
}
