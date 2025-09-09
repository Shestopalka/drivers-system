import { Injectable } from '@nestjs/common';
import { RegHandler } from '../handlers/authCase/registration.handler';
import { RegDto } from './dto/registration.dto';
import { UsersService } from '../users/users.service';
import { GetJWt } from '../handlers/authCase/getJwt.handler';
import { LoginDto } from './dto/login.dto';
import { LoginHandler } from '../handlers/authCase/login.handler';
import { LogsService } from '../logs/logs.service';

@Injectable()
export class AuthService {
  constructor(
    private readonly regHandler: RegHandler,
    private readonly userService: UsersService,
    private readonly getJwt: GetJWt,
    private readonly loginHandler: LoginHandler,
    private logsService: LogsService,
  ) {}

  async registration(dto: RegDto) {
    await this.regHandler.canHandle(dto);
    const user = await this.userService.createAccount(dto);
    const acces_token = await this.getJwt.canHandle({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    this.logsService.log(`Successful user registration id=${user.id}`);
    return { message: 'Registration succesfuly!', acces_token };
  }
  async login(dto: LoginDto) {
    const acces_token = await this.loginHandler.canHandle(dto);
    this.logsService.log(`User logged in, email=${dto.email}`);
    return { acces_token };
  }
}
