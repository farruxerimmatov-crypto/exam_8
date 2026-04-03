import { Module } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import { TelegramUpdate } from './telegram.update';
import { SmsModule } from '../sms/sms.module';
@Module({ imports: [SmsModule], providers: [TelegramService, TelegramUpdate], exports: [TelegramService] })
export class TelegramModule {}
