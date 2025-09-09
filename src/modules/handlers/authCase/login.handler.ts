import { ForbiddenException, Injectable } from '@nestjs/common';
import { IHandler } from 'src/interfaces/handler.interface';
import { LoginDto } from 'src/modules/auth/dto/login.dto';
import { UsersService } from 'src/modules/users/users.service';
import * as bcrypt from 'bcrypt';
import { GetJWt } from './getJwt.handler';

@Injectable()
export class LoginHandler implements IHandler<LoginDto, string> {
  constructor(
    private readonly userService: UsersService,
    private readonly getJwt: GetJWt,
  ) {}
  async canHandle(dto: LoginDto): Promise<string> {
    const user = await this.userService.getUserByEmail(dto.email);

    const isValidPass = await bcrypt.compare(dto.password, user.password);
    if (!isValidPass) throw new ForbiddenException('Password in correct');

    const acces_token = await this.getJwt.canHandle({
      userId: user.id,
      email: user.email,
      role: user.role,
    });
    return acces_token;
  }
}
