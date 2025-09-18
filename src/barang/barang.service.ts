import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Barang } from './entities/barang.entity';
import { CreateBarangDto } from './dto/create-barang.dto';
import { KategoriService } from '../kategori/kategori.service';

@Injectable()
export class BarangService {
  constructor(
    @InjectRepository(Barang)
    private barangRepository: Repository<Barang>,
    private kategoriService: KategoriService,
  ) {}

  async create(createBarangDto: CreateBarangDto): Promise<Barang> {
    // Verify that the kategori exists
    await this.kategoriService.findOne(createBarangDto.kategori_id);

    const barang = this.barangRepository.create(createBarangDto);
    return await this.barangRepository.save(barang);
  }

  async findAll(): Promise<Barang[]> {
    return await this.barangRepository.find({
      relations: ['kategori'],
    });
  }

  async findOne(id: number): Promise<Barang> {
    const barang = await this.barangRepository.findOne({
      where: { id },
      relations: ['kategori'],
    });

    if (!barang) {
      throw new NotFoundException(`Barang with ID ${id} not found`);
    }

    return barang;
  }

  async update(id: number, updateBarangDto: CreateBarangDto): Promise<Barang> {
    // Verify that the kategori exists
    if (updateBarangDto.kategori_id) {
      await this.kategoriService.findOne(updateBarangDto.kategori_id);
    }

    const barang = await this.findOne(id);
    this.barangRepository.merge(barang, updateBarangDto);
    return await this.barangRepository.save(barang);
  }

  async remove(id: number): Promise<void> {
    const result = await this.barangRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Barang with ID ${id} not found`);
    }
  }

  async updateStock(id: number, quantity: number): Promise<Barang> {
    const barang = await this.findOne(id);
    const newStock = barang.stok + quantity;

    if (newStock < 0) {
      throw new BadRequestException('Stock cannot be negative');
    }

    barang.stok = newStock;
    return await this.barangRepository.save(barang);
  }
}
