import { Injectable, OnModuleInit } from '@nestjs/common';
import { TelegramService } from './telegram.service';
import { PrismaService } from '../prisma/prisma.service';
import { Role } from '@prisma/client';

@Injectable()
export class TelegramUpdate implements OnModuleInit {
  constructor(private telegram: TelegramService, private prisma: PrismaService) {}

  onModuleInit() {
    const bot = this.telegram.bot;
    if (!bot) return;

    // /start buyrug'i
    bot.start(async (ctx) => {
      const telegramId = String(ctx.from.id);
      const user = await this.prisma.user.findUnique({ where: { telegramId } });

      if (!user) {
        return ctx.reply(
          '👋 Salom! EduBot tizimiga xush kelibsiz!\n\nTizimga kirish uchun telefon raqamingizni yuboring.',
          { reply_markup: { keyboard: [[{ text: '📱 Raqamni yuborish', request_contact: true }]], resize_keyboard: true } }
        );
      }

      await this.sendRoleMenu(ctx, user.role);
    });

    // Kontakt qabul qilish
    bot.on('contact', async (ctx) => {
      const phone = ctx.message.contact?.phone_number;
      const telegramId = String(ctx.from.id);
      if (!phone) return ctx.reply('Telefon raqam topilмади.');

      const user = await this.prisma.user.findFirst({ where: { phone: { contains: phone.slice(-9) } } });
      if (!user) return ctx.reply('❌ Bu raqam tizimda topilmadi. Admin bilan bog\'laning.');

      await this.prisma.user.update({ where: { id: user.id }, data: { telegramId } });
      await this.sendRoleMenu(ctx, user.role);
    });

    // Callback querylar
    bot.action('attendance', ctx => ctx.reply('📊 Davomat ko\'rish uchun o\'quvchini tanlang:'));
    bot.action('payment', ctx => ctx.reply('💳 To\'lov holati:'));
    bot.action('homework', ctx => ctx.reply('📚 Vazifalar:'));
    bot.action('rating', ctx => ctx.reply('🏆 Guruh reytingi:'));
  }

  private async sendRoleMenu(ctx: any, role: string) {
    const menus: Record<string, any> = {
      [Role.ADMIN]: {
        text: '🔐 <b>Admin panel</b>\nNimani qilmoqchisiz?',
        keyboard: [
          [{ text: "👥 O'quvchilar", callback_data: 'students' }, { text: '📚 Guruhlar', callback_data: 'groups' }],
          [{ text: '📊 Davomat', callback_data: 'attendance' }, { text: '💳 To\'lovlar', callback_data: 'payment' }],
          [{ text: '📈 Hisobotlar', callback_data: 'reports' }, { text: '📤 SMS yuborish', callback_data: 'sms' }],
        ],
      },
      [Role.TEACHER]: {
        text: '👨‍🏫 <b>O\'qituvchi paneli</b>',
        keyboard: [
          [{ text: '✅ Davomat belgilash', callback_data: 'mark_attendance' }],
          [{ text: '📚 Vazifa berish', callback_data: 'assign_hw' }, { text: '🏆 Reyting', callback_data: 'rating' }],
        ],
      },
      [Role.PARENT]: {
        text: '👨‍👩‍👧 <b>Ota-ona paneli</b>',
        keyboard: [
          [{ text: '📊 Davomat', callback_data: 'attendance' }, { text: '💳 To\'lov', callback_data: 'payment' }],
          [{ text: '📚 Vazifalar', callback_data: 'homework' }, { text: '🏆 Reyting', callback_data: 'rating' }],
        ],
      },
    };

    const menu = menus[role] || { text: 'Xush kelibsiz!', keyboard: [] };
    await ctx.reply(menu.text, {
      parse_mode: 'HTML',
      reply_markup: { inline_keyboard: menu.keyboard },
    });
  }
}
