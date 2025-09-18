import { Controller, Get, Post, Body, Param, Put, Delete, UseGuards } from '@nestjs/common';
import { KategoriService } from './kategori.service';
import { CreateKategoriDto } from './dto/create-kategori.dto';
import { Kategori } from './entities/kategori.entity';
import { AppThrottlerGuard } from '../common/guards/throttler.guard';

@Controller('kategori')
@UseGuards(AppThrottlerGuard)
export class KategoriController {
  constructor(private readonly kategoriService: KategoriService) {}

  @Post()
  create(@Body() createKategoriDto: CreateKategoriDto): Promise<Kategori> {
    return this.kategoriService.create(createKategoriDto);
  }

  @Get()
  findAll(): Promise<Kategori[]> {
    return this.kategoriService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Kategori> {
    return this.kategoriService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateKategoriDto: CreateKategoriDto): Promise<Kategori> {
    return this.kategoriService.update(+id, updateKategoriDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.kategoriService.remove(+id);
  }
}
