/* eslint-disable @typescript-eslint/no-unsafe-member-access */
import { Body, Controller, Get, Param, Post } from '@nestjs/common';
import { userService } from './user.service';

@Controller('/users')
export class UserController {
  constructor(private userService: userService) {}
  @Post()
  createUser(@Body() body) {
    return this.userService.createUser(body.user, body.address);
  }

  @Get(':id')
  getUser(@Param('id') id) {
    return this.userService.getUser(id);
  }
  @Get('address/:id')
  getAddress(@Param('id') id) {
    return this.userService.getAddress(id);
  }

  @Get('userOrder/:id')
  getUserOrders(@Param('id') id) {
    return this.userService.getUserOrders(id);
  }
}
