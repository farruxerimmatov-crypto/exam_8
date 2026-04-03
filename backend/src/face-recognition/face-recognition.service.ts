import { Injectable, Logger } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service';
import axios from 'axios';

@Injectable()
export class FaceRecognitionService {
  private readonly logger = new Logger(FaceRecognitionService.name);
  private readonly faceServiceUrl: string;

  constructor(private config: ConfigService, private prisma: PrismaService) {
    this.faceServiceUrl = this.config.get('FACE_SERVICE_URL', 'http://localhost:8000');
  }

  // Python face service ga rasm yuborish va vector olish
  async extractVector(imageBase64: string): Promise<number[]> {
    const { data } = await axios.post(`${this.faceServiceUrl}/extract`, { image: imageBase64 });
    return data.vector;
  }

  // Rasmdan o'quvchini aniqlash (cosine similarity)
  async identifyStudent(imageBase64: string, threshold = 0.6): Promise<string | null> {
    try {
      const { data } = await axios.post(`${this.faceServiceUrl}/identify`, { image: imageBase64, threshold });
      return data.student_id || null;
    } catch {
      return null;
    }
  }

  // O'quvchi vectorini ro'yxatga olish
  async registerFace(studentId: string, imageBase64: string): Promise<boolean> {
    const vector = await this.extractVector(imageBase64);
    await this.prisma.student.update({ where: { id: studentId }, data: { faceVector: vector } });
    // Python servisga ham yuborish
    await axios.post(`${this.faceServiceUrl}/register`, { student_id: studentId, vector });
    return true;
  }

  // Cosine similarity hisoblash (local fallback)
  cosineSimilarity(a: number[], b: number[]): number {
    const dot = a.reduce((sum, ai, i) => sum + ai * b[i], 0);
    const normA = Math.sqrt(a.reduce((s, ai) => s + ai * ai, 0));
    const normB = Math.sqrt(b.reduce((s, bi) => s + bi * bi, 0));
    return dot / (normA * normB);
  }
}
