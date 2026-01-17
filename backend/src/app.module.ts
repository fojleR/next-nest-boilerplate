// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { DatabaseModule } from './@core/database/database.module';
import { UsersModule } from './modules/users/users.module';
// Import your Feature Modules here later...

import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ContentsModule } from './modules/contents/contents.module';
import { ProtectedModule } from './modules/protected/protected.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [
    // 1. Config Module (Load .env)
    ConfigModule.forRoot({ isGlobal: true }),

    // 2. Database Module
    DatabaseModule,

    // 3. Throttler Module (Rate Limiting)
    ThrottlerModule.forRoot([
      {
        ttl: parseInt(process.env.THROTTLE_TTL ?? '60000', 10),
        limit: parseInt(process.env.THROTTLE_LIMIT ?? '10', 10),
      },
    ]),

    UsersModule,

    ContentsModule,

    ProtectedModule,

    AuthModule,

    // Feature Modules...
    // UsersModule,
    // OfficesModule,
    // ContentsModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule { }