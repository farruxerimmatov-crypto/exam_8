import { Controller, Get, Post, Param, UseGuards } from '@nestjs/common';
import { ApiTags, ApiBearerAuth, ApiOperation } from '@nestjs/swagger';
import { RatingService } from './rating.service';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
@ApiTags('Rating')
@ApiBearerAuth()
@UseGuards(JwtAuthGuard)
@Controller('rating')
export class RatingController {
  constructor(private service: RatingService) {}
  @Get('group/:groupId') @ApiOperation({ summary: 'Guruh reytingi' })
  getGroupRating(@Param('groupId') id: string) { return this.service.getGroupRating(id); }
  @Post('recalculate/:studentId') @ApiOperation({ summary: 'Ball qayta hisoблаш' })
  recalculate(@Param('studentId') id: string) { return this.service.updateStudentScore(id); }
}
