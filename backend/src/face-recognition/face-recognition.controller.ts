import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { FaceRecognitionService } from './face-recognition.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../common/guards/roles.guard';
import { Roles } from '../common/decorators/roles.decorator';
import { Role } from '@prisma/client';

@ApiTags('Face Recognition')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('face')
export class FaceRecognitionController {
  constructor(private service: FaceRecognitionService) {}

  @Post('register')
  @Roles(Role.ADMIN)
  @ApiOperation({ summary: "O'quvchi yuzini ro'yxatga olish" })
  register(@Body() body: { studentId: string; imageBase64: string }) {
    return this.service.registerFace(body.studentId, body.imageBase64);
  }

  @Post('identify')
  @Roles(Role.ADMIN, Role.TEACHER)
  @ApiOperation({ summary: "Rasmdan o'quvchini aniqlash" })
  identify(@Body() body: { imageBase64: string; threshold?: number }) {
    return this.service.identifyStudent(body.imageBase64, body.threshold);
  }
}
