import { Category } from 'src/category/category.entity';
import { Order } from 'src/order/order.entity';
import {
  Column,
  Entity,
  ManyToMany,
  ManyToOne,
  PrimaryGeneratedColumn,
} from 'typeorm';

@Entity('products')
export class Product {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  name: string;

  @Column()
  stock: number;

  @Column({ type: 'decimal', default: 200.0, precision: 10, scale: 2 })
  price: number;

  @ManyToMany(() => Order, (order) => order.products) //in order entity, product is mapped to which field
  orders: Order[];

  @ManyToOne(() => Category, (category) => category.products) //will point to primaryColumn of category entity
  category: Category;
}
