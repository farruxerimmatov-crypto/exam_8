import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';
import { SmsService } from '../sms/sms.service';
import { AttendanceStatus } from '@prisma/client';

@Injectable()
export class AttendanceService {
  constructor(private prisma: PrismaService, private sms: SmsService) {}

  async markAttendance(studentId: string, lessonId: string, status: AttendanceStatus, arrivedAt?: Date) {
    const record = await this.prisma.attendance.upsert({
      where: { studentId_lessonId: { studentId, lessonId } },
      update: { status, arrivedAt },
      create: { studentId, lessonId, status, arrivedAt },
      include: {
        student: { include: { parents: { include: { parent: { include: { user: true } } } } } },
        lesson: { include: { group: true } },
      },
    });

    if (!record.smsSent) {
      await this.sendSmsToParents(record);
      await this.prisma.attendance.update({ where: { id: record.id }, data: { smsSent: true } });
    }

    return record;
  }

  async markByFaceId(studentId: string, lessonId: string) {
    const now = new Date();
    const lesson = await this.prisma.lesson.findUnique({ where: { id: lessonId } });
    const lateThreshold = 15; // daqiqa
    const startTime = lesson?.startTime;
    const isLate = startTime && (now.getTime() - new Date(startTime).getTime()) > lateThreshold * 60000;
    const status = isLate ? AttendanceStatus.LATE : AttendanceStatus.PRESENT;
    return this.markAttendance(studentId, lessonId, status, now);
  }

  private async sendSmsToParents(record: any) {
    const student = record.student;
    const group = record.lesson?.group;
    for (const ps of student.parents) {
      const parent = ps.parent;
      let msg = '';
      if (record.status === AttendanceStatus.PRESENT) {
        msg = `Assalomu alaykum! Farzandingiz ${student.fullName} bugun ${group?.name} darsiga qatnashdi.`;
      } else if (record.status === AttendanceStatus.LATE) {
        msg = `Assalomu alaykum! Farzandingiz ${student.fullName} ${group?.name} darsiga kechikib keldi.`;
      } else if (record.status === AttendanceStatus.ABSENT) {
        msg = `Assalomu alaykum! Farzandingiz ${student.fullName} bugun ${group?.name} darsiga kelmadi.`;
      }
      if (msg && parent.phone) await this.sms.send(parent.phone, msg);
    }
  }

  async getStudentAttendance(studentId: string, from?: Date, to?: Date) {
    return this.prisma.attendance.findMany({
      where: {
        studentId,
        lesson: { date: { gte: from, lte: to } },
      },
      include: { lesson: { include: { group: true } } },
      orderBy: { lesson: { date: 'desc' } },
    });
  }

  async getGroupAttendance(groupId: string, lessonId?: string) {
    return this.prisma.attendance.findMany({
      where: { lesson: { groupId, ...(lessonId && { id: lessonId }) } },
      include: { student: true, lesson: true },
    });
  }

  async getActivityHeatmap(studentId: string, year: number) {
    const from = new Date(year, 0, 1);
    const to = new Date(year, 11, 31);
    const records = await this.prisma.attendance.findMany({
      where: { studentId, lesson: { date: { gte: from, lte: to } } },
      include: { lesson: true },
    });
    const map: Record<string, string> = {};
    for (const r of records) {
      const key = r.lesson.date.toISOString().split('T')[0];
      map[key] = r.status;
    }
    return map;
  }

  async markAbsentees(lessonId: string) {
    const lesson = await this.prisma.lesson.findUnique({
      where: { id: lessonId },
      include: { group: { include: { students: true } } },
    });
    for (const student of lesson.group.students) {
      const existing = await this.prisma.attendance.findUnique({
        where: { studentId_lessonId: { studentId: student.id, lessonId } },
      });
      if (!existing) {
        await this.markAttendance(student.id, lessonId, AttendanceStatus.ABSENT);
      }
    }
  }
}
