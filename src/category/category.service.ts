import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Category } from './category.entity';
import { Repository } from 'typeorm';

@Injectable()
export class CategoryService {
  constructor(
    @InjectRepository(Category) private categoryRepo: Repository<Category>,
  ) {}
  async createCategory(category) {
    const categoryObject = this.categoryRepo.create(category);
    return await this.categoryRepo.save(categoryObject);
  }

  async getCategory(id: number) {
    console.log('categoryservice', id);
    return await this.categoryRepo.findOne({
      where: { id: id },
      relations: ['parentCategory', 'subCategories'],
    });
  }
}
