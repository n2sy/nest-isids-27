import { Module } from '@nestjs/common';
import { BooksController } from './books.controller.js';
import { BooksService } from './books.service.js';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BookEntity } from './entities/book.entity.js';
import { AuthorController } from './author.controller.js';
import { AuthorService } from './author.service.js';
import { AuthorEntity } from './entities/author.entity.js';
import { FavouriteController } from './favourite.controller.js';
import { FavouriteEntity } from './entities/favourite.entity.js';

@Module({
  imports: [
    TypeOrmModule.forFeature([BookEntity, AuthorEntity, FavouriteEntity]),
  ],
  controllers: [BooksController, AuthorController, FavouriteController],
  providers: [BooksService, AuthorService],
})
export class BooksModule {}
