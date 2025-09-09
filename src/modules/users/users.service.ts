import { BadRequestException, Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Users } from './entities/user.entity';
import { Repository } from 'typeorm';
import { Profile } from '../auth/entities/profile.entity';
import { RegDto } from '../auth/dto/registration.dto';
import { UpdateUserDto } from './dto/update-user.dto';
import { DataSource } from 'typeorm';
import * as bcrypt from 'bcrypt';
import { ERoles } from 'src/common/lib/roles.enum';
import { LogsService } from '../logs/logs.service';

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(Users)
    private readonly usersRepo: Repository<Users>,
    @InjectRepository(Profile)
    private readonly profileRepo: Repository<Profile>,
    private readonly dataSource: DataSource,
    private readonly logsService: LogsService,
  ) {}

  async createAccount(dto: RegDto) {
    return this.dataSource.transaction(async (manager) => {
      const user = manager.create(Users, {
        ...dto,
        role: ERoles.ROLE_DRIVER,
        user_profile: dto.isDriver ? { username: dto.username } : undefined,
      });
      manager.save(user);
      this.logsService.log(`User ${user.id} saved to the Users table`);
      return user;
    });
  }

  async getUserById(userId: number) {
    try {
      const findById = await this.usersRepo.findOne({
        where: {
          id: userId,
        },
      });
      if (!findById) throw new BadRequestException('User not found');

      return findById;
    } catch (err) {
      throw err;
    }
  }

  async getProfileById(profileId: number) {
    const profileById = await this.profileRepo.findOne({
      where: {
        id: profileId,
      },
    });
    return profileById ? profileById : NaN;
  }

  async getUserByEmail(email: string) {
    try {
      const findByEmail = await this.usersRepo.findOne({
        where: {
          email: email,
        },
      });

      if (!findByEmail) throw new BadRequestException('User not found');
      return findByEmail;
    } catch (err) {
      throw err;
    }
  }

  async isUserByPhone(phone: string) {
    try {
      const findByPhone = await this.usersRepo.findOne({
        where: {
          phone: phone,
        },
      });
      if (!findByPhone) return false;

      return true;
    } catch (err) {
      throw err;
    }
  }

  async isUserByEmail(email: string) {
    try {
      const findByEmail = await this.usersRepo.findOne({
        where: {
          email: email,
        },
      });

      if (!findByEmail) return false;
      return true;
    } catch (err) {
      throw err;
    }
  }

  async updateUser(dto: UpdateUserDto) {
    return await this.usersRepo.update(
      { id: dto.userId },
      { ...dto.updateData },
    );
  }

  async deleteUser(userId: number) {
    await this.usersRepo.delete({ id: userId });
    return { message: 'User deleted' };
  }
}
