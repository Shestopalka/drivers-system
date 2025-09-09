import { Module } from '@nestjs/common';
import { UsersModule } from '../users/users.module';
import { HandlersModule } from '../handlers/handlers.module';
import { AuthService } from './auth.service';
import { JwtConfigModule } from './jwt/jwt-config.module';
import { AuthController } from './auth.controller';
import { LogsModule } from '../logs/logs.module';

@Module({
  imports: [UsersModule, HandlersModule, JwtConfigModule, LogsModule],
  providers: [AuthService],
  controllers: [AuthController],
})
export class AuthModule {}
