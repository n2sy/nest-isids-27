import {
  Column,
  Entity,
  ManyToOne,
  PrimaryGeneratedColumn,
  Unique,
} from 'typeorm';
import { UserEntity } from '../../auth/entities/user.entity.js';
import { BookEntity } from './book.entity.js';
import { Delete } from '@nestjs/common';

@Entity('favoris')
@Unique(['user', 'book'])
export class FavouriteEntity {
  @PrimaryGeneratedColumn()
  id: number;

  @ManyToOne((type) => UserEntity, (u: any) => u.id, { onDelete: 'CASCADE' })
  user: UserEntity;

  @ManyToOne((type) => BookEntity, (u: any) => u.id, { onDelete: 'CASCADE' })
  book: BookEntity;

  @Column()
  createdAt: Date;
}
