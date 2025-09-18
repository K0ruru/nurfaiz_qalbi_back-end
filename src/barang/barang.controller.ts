import { Controller, Get, Post, Body, Param, Put, Delete, Patch, UseGuards } from '@nestjs/common';
import { AppThrottlerGuard } from '../common/guards/throttler.guard';
import { BarangService } from './barang.service';
import { CreateBarangDto } from './dto/create-barang.dto';
import { Barang } from './entities/barang.entity';

@Controller('barang')
@UseGuards(AppThrottlerGuard)
export class BarangController {
  constructor(private readonly barangService: BarangService) {}

  @Post()
  create(@Body() createBarangDto: CreateBarangDto): Promise<Barang> {
    return this.barangService.create(createBarangDto);
  }

  @Get()
  findAll(): Promise<Barang[]> {
    return this.barangService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string): Promise<Barang> {
    return this.barangService.findOne(+id);
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateBarangDto: CreateBarangDto): Promise<Barang> {
    return this.barangService.update(+id, updateBarangDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string): Promise<void> {
    return this.barangService.remove(+id);
  }

  @Patch(':id/stock')
  updateStock(@Param('id') id: string, @Body('quantity') quantity: number): Promise<Barang> {
    return this.barangService.updateStock(+id, quantity);
  }
}
