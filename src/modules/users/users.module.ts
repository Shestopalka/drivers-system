import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from './entities/user.entity';
import { Profile } from '../auth/entities/profile.entity';
import { UsersService } from './users.service';
import { LogsService } from '../logs/logs.service';
import { LogsModule } from '../logs/logs.module';

@Module({
  imports: [TypeOrmModule.forFeature([Users, Profile]), LogsModule],
  providers: [UsersService],
  exports: [UsersService],
})
export class UsersModule {}
