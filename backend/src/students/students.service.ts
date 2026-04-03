import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StudentsService {
  constructor(private prisma: PrismaService) {}

  findAll(groupId?: string) {
    return this.prisma.student.findMany({
      where: groupId ? { groupId } : {},
      include: { group: true, user: { select: { phone: true, isActive: true } } },
      orderBy: { fullName: 'asc' },
    });
  }

  async findOne(id: string) {
    const s = await this.prisma.student.findUnique({
      where: { id },
      include: {
        group: true,
        user: { select: { phone: true, isActive: true, telegramId: true } },
        parents: { include: { parent: true } },
        payments: { orderBy: { createdAt: 'desc' }, take: 12 },
      },
    });
    if (!s) throw new NotFoundException('O\'quvchi topilmadi');
    return s;
  }

  create(data: any) {
    return this.prisma.student.create({ data, include: { group: true } });
  }

  update(id: string, data: any) {
    return this.prisma.student.update({ where: { id }, data });
  }

  delete(id: string) {
    return this.prisma.student.delete({ where: { id } });
  }

  async updateFaceVector(studentId: string, vector: number[]) {
    return this.prisma.student.update({ where: { id: studentId }, data: { faceVector: vector } });
  }

  async getProfile(studentId: string) {
    const student = await this.findOne(studentId);
    const now = new Date();
    const year = now.getFullYear();
    const attendances = await this.prisma.attendance.findMany({
      where: { studentId, lesson: { date: { gte: new Date(year, 0, 1) } } },
      include: { lesson: true },
    });
    const total = attendances.length;
    const present = attendances.filter(a => a.status === 'PRESENT' || a.status === 'LATE').length;
    const rate = total > 0 ? Math.round((present / total) * 100) : 0;
    return { ...student, stats: { total, present, absent: total - present, rate } };
  }
}
