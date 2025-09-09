import { Module } from '@nestjs/common';
import { JwtConfigModule } from '../auth/jwt/jwt-config.module';
import { RegHandler } from './authCase/registration.handler';
import { UsersModule } from '../users/users.module';
import { GetJWt } from './authCase/getJwt.handler';
import { LoginHandler } from './authCase/login.handler';

@Module({
  imports: [JwtConfigModule, UsersModule],
  providers: [RegHandler, GetJWt, LoginHandler],
  exports: [RegHandler, GetJWt, LoginHandler],
})
export class HandlersModule {}
