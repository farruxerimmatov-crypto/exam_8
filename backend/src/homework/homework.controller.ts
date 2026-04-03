import { Controller, Get, Post, Put, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { HomeworkService } from './homework.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Homework')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('homework')
export class HomeworkController {
  constructor(private service: HomeworkService) {}

  @Get('group/:groupId') findByGroup(@Param('groupId') id: string) { return this.service.findByGroup(id); }
  @Get(':id/submissions') @Roles(Role.ADMIN, Role.TEACHER) getSubmissions(@Param('id') id: string) { return this.service.getSubmissions(id); }
  @Get('student/:studentId') getStudentHomeworks(@Param('studentId') id: string) { return this.service.getStudentHomeworks(id); }

  @Post() @Roles(Role.ADMIN, Role.TEACHER) @ApiOperation({ summary: 'Vazifa berish' })
  create(@Body() body: any) { return this.service.create(body); }

  @Put(':homeworkId/student/:studentId') @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: 'Vazifa holatini yangilash' })
  updateSubmission(@Param('homeworkId') hid: string, @Param('studentId') sid: string, @Body() body: any) {
    return this.service.updateSubmission(hid, sid, body.status, body);
  }
}
