import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { PaymentType, PaymentStatus } from '@prisma/client';

@Injectable()
export class PaymentService {
  constructor(private prisma: PrismaService) {}

  findAll(studentId?: string) {
    return this.prisma.payment.findMany({
      where: studentId ? { studentId } : {},
      include: { student: true },
      orderBy: { createdAt: 'desc' },
    });
  }

  create(data: { studentId: string; amount: number; type: PaymentType; month: number; year: number; note?: string }) {
    return this.prisma.payment.create({
      data: { ...data, status: PaymentStatus.PAID, paidAt: new Date() },
      include: { student: true },
    });
  }

  async getMonthlyStatus(groupId: string, month: number, year: number) {
    const students = await this.prisma.student.findMany({ where: { groupId } });
    const payments = await this.prisma.payment.findMany({
      where: { month, year, studentId: { in: students.map(s => s.id) } },
    });
    return students.map(s => ({
      student: s,
      payment: payments.find(p => p.studentId === s.id) || null,
      isPaid: payments.some(p => p.studentId === s.id && p.status === PaymentStatus.PAID),
    }));
  }

  getHistory(studentId: string) {
    return this.prisma.payment.findMany({
      where: { studentId },
      orderBy: [{ year: 'desc' }, { month: 'desc' }],
    });
  }

  updateStatus(id: string, status: PaymentStatus) {
    return this.prisma.payment.update({ where: { id }, data: { status } });
  }
}
