import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { UsersModule } from './users.module';
import { UsersService } from './users.provider';
import { ProductController } from './product.controller';

@Module({
  imports: [UsersModule],
  controllers: [AppController, ProductController],
  providers: [AppService, UsersService],
})
export class AppModule {}
