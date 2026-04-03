import { Controller, Get, Post, Put, Delete, Body, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { GroupsService } from './groups.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Groups')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('groups')
export class GroupsController {
  constructor(private service: GroupsService) {}

  @Get() @ApiOperation({ summary: 'Barcha guruhlar' }) findAll() { return this.service.findAll(); }
  @Get(':id') @ApiOperation({ summary: 'Guruh' }) findOne(@Param('id') id: string) { return this.service.findOne(id); }
  @Get(':id/lessons') @ApiOperation({ summary: 'Darslar' }) getLessons(@Param('id') id: string) { return this.service.getLessons(id); }

  @Post() @Roles(Role.ADMIN) @ApiOperation({ summary: 'Guruh yaratish' })
  create(@Body() body: any) { return this.service.create(body); }

  @Post(':id/lessons') @Roles(Role.ADMIN, Role.TEACHER) @ApiOperation({ summary: "Dars qo'shish" })
  createLesson(@Param('id') id: string, @Body() body: any) { return this.service.createLesson(id, body); }

  @Put(':id') @Roles(Role.ADMIN) @ApiOperation({ summary: 'Guruhni yangilash' })
  update(@Param('id') id: string, @Body() body: any) { return this.service.update(id, body); }

  @Delete(':id') @Roles(Role.ADMIN) @ApiOperation({ summary: "Guruhni o'chirish" })
  delete(@Param('id') id: string) { return this.service.delete(id); }
}
