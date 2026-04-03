import { Controller, Get, Post, Put, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { PaymentService } from './payment.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Payment')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('payment')
export class PaymentController {
  constructor(private service: PaymentService) {}

  @Get() @Roles(Role.ADMIN) findAll(@Query('studentId') sid?: string) { return this.service.findAll(sid); }
  @Get('history/:studentId') getHistory(@Param('studentId') id: string) { return this.service.getHistory(id); }
  @Get('monthly/:groupId') @Roles(Role.ADMIN)
  monthly(@Param('groupId') gid: string, @Query('month') m: string, @Query('year') y: string) {
    return this.service.getMonthlyStatus(gid, +m, +y);
  }
  @Post() @Roles(Role.ADMIN) create(@Body() body: any) { return this.service.create(body); }
  @Put(':id/status') @Roles(Role.ADMIN) updateStatus(@Param('id') id: string, @Body() body: any) {
    return this.service.updateStatus(id, body.status);
  }
}
