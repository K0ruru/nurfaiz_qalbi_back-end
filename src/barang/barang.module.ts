import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BarangController } from './barang.controller';
import { BarangService } from './barang.service';
import { Barang } from './entities/barang.entity';
import { KategoriModule } from '../kategori/kategori.module';

@Module({
  imports: [TypeOrmModule.forFeature([Barang]), KategoriModule],
  controllers: [BarangController],
  providers: [BarangService],
})
export class BarangModule {}
