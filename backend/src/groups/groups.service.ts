import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class GroupsService {
  constructor(private prisma: PrismaService) {}

  findAll() {
    return this.prisma.group.findMany({
      include: { teacher: true, _count: { select: { students: true } } },
      orderBy: { name: 'asc' },
    });
  }

  findOne(id: string) {
    return this.prisma.group.findUnique({
      where: { id },
      include: { teacher: true, students: { include: { user: { select: { phone: true } } } }, lessons: { take: 10, orderBy: { date: 'desc' } } },
    });
  }

  create(data: any) { return this.prisma.group.create({ data }); }
  update(id: string, data: any) { return this.prisma.group.update({ where: { id }, data }); }
  delete(id: string) { return this.prisma.group.delete({ where: { id } }); }

  createLesson(groupId: string, data: any) {
    return this.prisma.lesson.create({ data: { ...data, groupId } });
  }

  getLessons(groupId: string) {
    return this.prisma.lesson.findMany({ where: { groupId }, orderBy: { date: 'desc' } });
  }
}
