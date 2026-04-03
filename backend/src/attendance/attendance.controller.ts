import { Controller, Get, Post, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { AttendanceService } from './attendance.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Attendance')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('attendance')
export class AttendanceController {
  constructor(private service: AttendanceService) {}

  @Post('face-id')
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: 'Face ID orqali davomat belgilash' })
  markByFaceId(@Body() body: { studentId: string; lessonId: string }) {
    return this.service.markByFaceId(body.studentId, body.lessonId);
  }

  @Post('manual')
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: 'Qo\'lda davomat belgilash' })
  markManual(@Body() body: { studentId: string; lessonId: string; status: any }) {
    return this.service.markAttendance(body.studentId, body.lessonId, body.status);
  }

  @Post('mark-absentees/:lessonId')
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: 'Kelmaganlarni avtomatik belgilash' })
  markAbsentees(@Param('lessonId') lessonId: string) {
    return this.service.markAbsentees(lessonId);
  }

  @Get('student/:studentId')
  @ApiOperation({ summary: 'O\'quvchi davomati' })
  getStudentAttendance(
    @Param('studentId') studentId: string,
    @Query('from') from?: string,
    @Query('to') to?: string,
  ) {
    return this.service.getStudentAttendance(studentId, from ? new Date(from) : undefined, to ? new Date(to) : undefined);
  }

  @Get('heatmap/:studentId')
  @ApiOperation({ summary: 'Faollik heatmap (GitHub uslubida)' })
  getHeatmap(@Param('studentId') studentId: string, @Query('year') year: string) {
    return this.service.getActivityHeatmap(studentId, parseInt(year) || new Date().getFullYear());
  }

  @Get('group/:groupId')
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: 'Guruh davomati' })
  getGroupAttendance(@Param('groupId') groupId: string, @Query('lessonId') lessonId?: string) {
    return this.service.getGroupAttendance(groupId, lessonId);
  }
}
