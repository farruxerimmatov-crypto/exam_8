import { Module } from '@nestjs/common';
import { HomeworkService } from './homework.service';
import { HomeworkController } from './homework.controller';
import { SmsModule } from '../sms/sms.module';
@Module({ imports: [SmsModule], providers: [HomeworkService], controllers: [HomeworkController], exports: [HomeworkService] })
export class HomeworkModule {}
