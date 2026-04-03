import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';

@Injectable()
export class SmsService {
  private readonly logger = new Logger(SmsService.name);
  constructor(private config: ConfigService, private prisma: PrismaService) {}

  async send(phone: string, message: string): Promise<boolean> {
    const provider = this.config.get('SMS_PROVIDER', 'mock');
    try {
      let response: any;
      if (provider === 'eskiz') response = await this.sendEskiz(phone, message);
      else response = await this.sendMock(phone, message);
      await this.prisma.smsLog.create({ data: { phone, message, status: 'sent', provider, response } });
      return true;
    } catch (err) {
      this.logger.error(`SMS xato: ${err.message}`);
      await this.prisma.smsLog.create({ data: { phone, message, status: 'failed', provider, response: { error: err.message } } });
      return false;
    }
  }

  private async sendEskiz(phone: string, message: string) {
    const { data: auth } = await axios.post('https://notify.eskiz.uz/api/auth/login', {
      email: this.config.get('ESKIZ_EMAIL'), password: this.config.get('ESKIZ_PASSWORD'),
    });
    const { data } = await axios.post('https://notify.eskiz.uz/api/message/sms/send',
      { mobile_phone: phone.replace('+', ''), message, from: '4546' },
      { headers: { Authorization: `Bearer ${auth.data.token}` } }
    );
    return data;
  }

  private sendMock(phone: string, message: string) {
    this.logger.log(`[MOCK SMS] ${phone}: ${message}`);
    return Promise.resolve({ status: 'mock' });
  }

  async sendBulk(phones: string[], message: string) {
    return Promise.all(phones.map(p => this.send(p, message)));
  }
}
