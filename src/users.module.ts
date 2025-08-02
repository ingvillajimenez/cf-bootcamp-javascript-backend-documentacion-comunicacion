import { Module } from '@nestjs/common';
import { UsersService } from './users.provider';
import { UsersController } from './users.controller';

@Module({
  controllers: [UsersController],
  providers: [UsersService],
})
export class UsersModule {}
