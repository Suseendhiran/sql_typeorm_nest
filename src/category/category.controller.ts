import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { CategoryService } from './category.service';

@Controller('productCategories')
export class CategoriesController {
  constructor(private categoryService: CategoryService) {}
  @Post()
  async createCategory(@Body() body) {
    return this.categoryService.createCategory(body);
  }

  @Get(':id')
  async getCategory(@Param('id') id) {
    return this.categoryService.getCategory(id);
  }
}
