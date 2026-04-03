import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SmsService } from '../sms/sms.service';
import { HomeworkStatus } from '@prisma/client';

@Injectable()
export class HomeworkService {
  constructor(private prisma: PrismaService, private sms: SmsService) {}

  findByGroup(groupId: string) {
    return this.prisma.homework.findMany({
      where: { groupId },
      include: { _count: { select: { submissions: true } } },
      orderBy: { dueDate: 'desc' },
    });
  }

  create(data: any) { return this.prisma.homework.create({ data }); }

  async updateSubmission(homeworkId: string, studentId: string, status: HomeworkStatus, data?: any) {
    const sub = await this.prisma.homeworkSubmission.upsert({
      where: { homeworkId_studentId: { homeworkId, studentId } },
      update: { status, ...data },
      create: { homeworkId, studentId, status, ...data },
      include: {
        student: { include: { parents: { include: { parent: true } } } },
        homework: true,
      },
    });

    if (status === HomeworkStatus.MISSING && !sub.smsSent) {
      for (const ps of sub.student.parents) {
        const msg = `Assalomu alaykum! Farzandingiz ${sub.student.fullName} "${sub.homework.title}" vazifasini bajarмadi.`;
        await this.sms.send(ps.parent.phone, msg);
      }
      await this.prisma.homeworkSubmission.update({ where: { id: sub.id }, data: { smsSent: true } });
    }
    return sub;
  }

  getSubmissions(homeworkId: string) {
    return this.prisma.homeworkSubmission.findMany({
      where: { homeworkId },
      include: { student: true },
    });
  }

  getStudentHomeworks(studentId: string) {
    return this.prisma.homeworkSubmission.findMany({
      where: { studentId },
      include: { homework: true },
      orderBy: { homework: { dueDate: 'desc' } },
    });
  }
}
