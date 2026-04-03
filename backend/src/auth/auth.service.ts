// src/auth/auth.service.ts
import { Injectable, UnauthorizedException, ConflictException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import * as bcrypt from 'bcrypt';
import { PrismaService } from '../prisma/prisma.service';
import { RegisterDto } from './dto/register.dto';
import { LoginDto } from './dto/login.dto';
import { Role } from '@prisma/client';

@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwt: JwtService,
    private config: ConfigService,
  ) {}

  async register(dto: RegisterDto) {
    const exists = await this.prisma.user.findUnique({ where: { phone: dto.phone } });
    if (exists) throw new ConflictException('Bu raqam allaqachon ro'yxatdan o'tgan');

    const hash = await bcrypt.hash(dto.password, 10);

    const user = await this.prisma.user.create({
      data: {
        phone: dto.phone,
        passwordHash: hash,
        role: dto.role || Role.PARENT,
      },
    });

    return this.signToken(user.id, user.phone, user.role);
  }

  async login(dto: LoginDto) {
    const user = await this.prisma.user.findUnique({ where: { phone: dto.phone } });
    if (!user) throw new UnauthorizedException('Telefon raqam yoki parol noto'g'ri');

    const match = await bcrypt.compare(dto.password, user.passwordHash);
    if (!match) throw new UnauthorizedException('Telefon raqam yoki parol noto'g'ri');

    if (!user.isActive) throw new UnauthorizedException('Foydalanuvchi bloklangan');

    return this.signToken(user.id, user.phone, user.role);
  }

  async loginWithTelegram(telegramId: string) {
    const user = await this.prisma.user.findUnique({ where: { telegramId } });
    if (!user) throw new UnauthorizedException('Telegram orqali foydalanuvchi topilmadi');
    return this.signToken(user.id, user.phone, user.role);
  }

  async validateUser(phone: string, password: string) {
    const user = await this.prisma.user.findUnique({ where: { phone } });
    if (!user) return null;
    const valid = await bcrypt.compare(password, user.passwordHash);
    return valid ? user : null;
  }

  private signToken(userId: string, phone: string, role: string) {
    const payload = { sub: userId, phone, role };
    return {
      access_token: this.jwt.sign(payload),
      user: { id: userId, phone, role },
    };
  }

  async getMe(userId: string) {
    return this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true, phone: true, role: true, telegramId: true,
        student: { select: { id: true, fullName: true, groupId: true } },
        teacher: { select: { id: true, fullName: true } },
        parent: { select: { id: true, fullName: true, children: { include: { student: true } } } },
      },
    });
  }
}
