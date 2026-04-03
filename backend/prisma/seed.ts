import { PrismaClient, Role } from '@prisma/client';
import * as bcrypt from 'bcrypt';

const prisma = new PrismaClient();

async function main() {
  const hash = await bcrypt.hash('admin123456', 10);

  // Admin
  const adminUser = await prisma.user.upsert({
    where: { phone: '+998901000001' },
    update: {},
    create: { phone: '+998901000001', passwordHash: hash, role: Role.ADMIN },
  });

  // Teacher
  const teacherUser = await prisma.user.upsert({
    where: { phone: '+998901000002' },
    update: {},
    create: { phone: '+998901000002', passwordHash: hash, role: Role.TEACHER,
      teacher: { create: { fullName: 'Abdullayev Jahongir' } } },
    include: { teacher: true },
  });

  // Group
  const group = await prisma.group.upsert({
    where: { id: 'group-001' },
    update: {},
    create: { id: 'group-001', name: 'Frontend - Guruh 1', teacherId: (teacherUser as any).teacher?.id, monthlyFee: 500000, startTime: '09:00', endTime: '11:00', room: '101' },
  });

  // Parent + Student
  const parentUser = await prisma.user.upsert({
    where: { phone: '+998901000003' },
    update: {},
    create: { phone: '+998901000003', passwordHash: hash, role: Role.PARENT,
      parent: { create: { fullName: 'Karimov Baxtiyor', phone: '+998901000003' } } },
    include: { parent: true },
  });

  const studentUser = await prisma.user.upsert({
    where: { phone: '+998901000004' },
    update: {},
    create: { phone: '+998901000004', passwordHash: hash, role: Role.STUDENT,
      student: { create: { fullName: 'Karimova Dilnoza', groupId: group.id } } },
    include: { student: true },
  });

  if ((parentUser as any).parent && (studentUser as any).student) {
    await prisma.parentStudent.upsert({
      where: { parentId_studentId: { parentId: (parentUser as any).parent.id, studentId: (studentUser as any).student.id } },
      update: {},
      create: { parentId: (parentUser as any).parent.id, studentId: (studentUser as any).student.id },
    });
  }

  console.log('✅ Seed muvaffaqiyatli bajarildi');
  console.log('Admin: +998901000001 / admin123456');
  console.log("O'qituvchi: +998901000002 / admin123456");
  console.log('Ota-ona: +998901000003 / admin123456');
}

main().catch(console.error).finally(() => prisma.$disconnect());
