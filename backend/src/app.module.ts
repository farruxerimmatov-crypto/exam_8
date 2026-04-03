// src/app.module.ts
import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { ThrottlerModule } from '@nestjs/throttler';
import { EventEmitterModule } from '@nestjs/event-emitter';
import { ScheduleModule } from '@nestjs/schedule';
import { BullModule } from '@nestjs/bull';

import { PrismaModule } from './prisma/prisma.module';
import { AuthModule } from './auth/auth.module';
import { UsersModule } from './users/users.module';
import { StudentsModule } from './students/students.module';
import { GroupsModule } from './groups/groups.module';
import { AttendanceModule } from './attendance/attendance.module';
import { SmsModule } from './sms/sms.module';
import { PaymentModule } from './payment/payment.module';
import { HomeworkModule } from './homework/homework.module';
import { RatingModule } from './rating/rating.module';
import { TelegramModule } from './telegram/telegram.module';
import { FaceRecognitionModule } from './face-recognition/face-recognition.module';
import { validate } from './config/env.validation';

@Module({
  imports: [
    // Config
    ConfigModule.forRoot({ isGlobal: true, validate }),

    // Rate limiting
    ThrottlerModule.forRoot([{ ttl: 60000, limit: 100 }]),

    // Events
    EventEmitterModule.forRoot(),

    // Cron jobs
    ScheduleModule.forRoot(),

    // Queue
    BullModule.forRoot({
      redis: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT) || 6379,
      },
    }),

    // Core modules
    PrismaModule,
    AuthModule,
    UsersModule,
    StudentsModule,
    GroupsModule,
    AttendanceModule,
    SmsModule,
    PaymentModule,
    HomeworkModule,
    RatingModule,
    TelegramModule,
    FaceRecognitionModule,
  ],
})
export class AppModule {}
