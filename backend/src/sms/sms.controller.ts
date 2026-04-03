import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { SmsService } from './sms.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('SMS')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('sms')
export class SmsController {
  constructor(private sms: SmsService) {}

  @Post('send')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: 'SMS yuborish' })
  send(@Body() body: { phone: string; message: string }) { return this.sms.send(body.phone, body.message); }

  @Post('bulk')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "Ko'plab SMS" })
  bulk(@Body() body: { phones: string[]; message: string }) { return this.sms.sendBulk(body.phones, body.message); }
}
