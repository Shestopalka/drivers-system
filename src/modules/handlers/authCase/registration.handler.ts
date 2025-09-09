import { BadRequestException, Injectable } from '@nestjs/common';
import { IHandler } from 'src/interfaces/handler.interface';
import { RegDto } from 'src/modules/auth/dto/registration.dto';
import { UsersService } from 'src/modules/users/users.service';

@Injectable()
export class RegHandler implements IHandler<RegDto, void> {
  constructor(private readonly userService: UsersService) {}
  async canHandle(dto: RegDto): Promise<void> {
    const findUserByEmail = await this.userService.isUserByEmail(dto.email);
    if (findUserByEmail)
      throw new BadRequestException('This email already exists!');
    const findUserByPhone = await this.userService.isUserByPhone(dto.phone);
    if (findUserByPhone)
      throw new BadRequestException('This phone already exists!');
  }
}
