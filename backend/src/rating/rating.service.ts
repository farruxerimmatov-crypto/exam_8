import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class RatingService {
  constructor(private prisma: PrismaService) {}

  async getGroupRating(groupId: string) {
    const students = await this.prisma.student.findMany({
      where: { groupId },
      include: {
        attendances: true,
        homeworks: true,
      },
    });

    const rated = students.map(s => {
      const attendScore = s.attendances.filter(a => a.status === 'PRESENT' || a.status === 'LATE').length * 2;
      const hwScore = s.homeworks.filter(h => h.status === 'SUBMITTED' || h.status === 'GRADED').length * 5;
      const gradeScore = s.homeworks.filter(h => h.score).reduce((acc, h) => acc + (h.score || 0), 0);
      const totalScore = attendScore + hwScore + gradeScore;
      return { ...s, totalScore };
    });

    rated.sort((a, b) => b.totalScore - a.totalScore);
    return rated.map((s, i) => ({ rank: i + 1, ...s }));
  }

  async updateStudentScore(studentId: string) {
    const [attendances, homeworks] = await Promise.all([
      this.prisma.attendance.findMany({ where: { studentId } }),
      this.prisma.homeworkSubmission.findMany({ where: { studentId } }),
    ]);
    const attendScore = attendances.filter(a => a.status === 'PRESENT' || a.status === 'LATE').length * 2;
    const hwScore = homeworks.filter(h => h.status === 'SUBMITTED' || h.status === 'GRADED').length * 5;
    const gradeScore = homeworks.filter(h => h.score).reduce((acc, h) => acc + (h.score || 0), 0);
    const totalScore = attendScore + hwScore + gradeScore;
    await this.prisma.student.update({ where: { id: studentId }, data: { totalScore } });
    return totalScore;
  }
}
