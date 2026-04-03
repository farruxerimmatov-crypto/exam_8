import { Injectable, Logger, OnModuleInit } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { Telegraf } from 'telegraf';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class TelegramService implements OnModuleInit {
  private readonly logger = new Logger(TelegramService.name);
  bot: Telegraf;

  constructor(private config: ConfigService, private prisma: PrismaService) {
    const token = this.config.get<string>('TELEGRAM_BOT_TOKEN');
    if (token) this.bot = new Telegraf(token);
  }

  async onModuleInit() {
    if (!this.bot) return;
    this.bot.launch().catch(err => this.logger.error('Bot launch error:', err));
    this.logger.log('Telegram bot ishga tushdi');
  }

  async sendMessage(chatId: string | number, text: string, extra?: any) {
    if (!this.bot) return;
    try {
      await this.bot.telegram.sendMessage(chatId, text, { parse_mode: 'HTML', ...extra });
    } catch (err) {
      this.logger.error(`Telegram xabar yuborishda xato: ${err.message}`);
    }
  }

  async notifyParent(telegramId: string, studentName: string, type: 'present' | 'absent' | 'late' | 'homework') {
    const messages: Record<string, string> = {
      present: `✅ <b>Davomat</b>\nFarzandingiz <b>${studentName}</b> darsga keldi.`,
      absent:  `❌ <b>Davomat</b>\nFarzandingiz <b>${studentName}</b> darsga kelmadi.`,
      late:    `⚠️ <b>Davomat</b>\nFarzandingiz <b>${studentName}</b> darsga kechikib keldi.`,
      homework:`📚 <b>Vazifa</b>\nFarzandingiz <b>${studentName}</b> uyga vazifani bajarмади.`,
    };
    await this.sendMessage(telegramId, messages[type]);
  }
}
