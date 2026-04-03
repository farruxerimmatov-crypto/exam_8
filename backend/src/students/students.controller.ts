import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { StudentsService } from './students.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Students')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('students')
export class StudentsController {
  constructor(private service: StudentsService) {}

  @Get()
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: "Barcha o'quvchilar" })
  findAll(@Query('groupId') groupId?: string) { return this.service.findAll(groupId); }

  @Get(':id')
  @ApiOperation({ summary: "O'quvchi ma'lumoti" })
  findOne(@Param('id') id: string) { return this.service.findOne(id); }

  @Get(':id/profile')
  @ApiOperation({ summary: "To'liq profil + statistika" })
  getProfile(@Param('id') id: string) { return this.service.getProfile(id); }

  @Post()
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "Yangi o'quvchi qo'shish" })
  create(@Body() body: any) { return this.service.create(body); }

  @Put(':id')
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: "O'quvchi ma'lumotlarini yangilash" })
  update(@Param('id') id: string, @Body() body: any) { return this.service.update(id, body); }

  @Put(':id/face-vector')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'Face vector saqlash' })
  updateFaceVector(@Param('id') id: string, @Body() body: { vector: number[] }) {
    return this.service.updateFaceVector(id, body.vector);
  }

  @Delete(':id')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "O'quvchini o'chirish" })
  delete(@Param('id') id: string) { return this.service.delete(id); }
}
