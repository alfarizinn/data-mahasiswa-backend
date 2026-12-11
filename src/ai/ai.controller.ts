import { Body, Controller, Post, UseGuards } from '@nestjs/common';
import { AiService } from './ai.service';
import { AuthGuard } from './auth.guard';
import { ParseMahasiswaDto } from './dto/parse-mahasiswa.dto';

@Controller('ai')
export class AiController {
  constructor(private readonly aiService: AiService) {}

  @Post('parse')
  @UseGuards(AuthGuard)
  async parseMahasiswa(@Body() dto: ParseMahasiswaDto) {
    const data = await this.aiService.ekstrakDataMahasiswa(dto.teks);
    return {
      status: 'sukses',
      data,
    };
  }
}