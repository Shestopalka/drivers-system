import { Module } from '@nestjs/common';
import { AuthModule } from './modules/auth/auth.module';
import { HandlersModule } from './modules/handlers/handlers.module';
import { ConfigModule } from '@nestjs/config';
import { DBModule } from './common/db/db.module';
import { LogsModule } from './modules/logs/logs.module';

@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    AuthModule,
    HandlersModule,
    DBModule,
    LogsModule,
  ],
  providers: [],
  exports: [],
})
export class AppModule {}
