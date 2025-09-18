import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Kategori } from './entities/kategori.entity';
import { CreateKategoriDto } from './dto/create-kategori.dto';

@Injectable()
export class KategoriService {
  constructor(
    @InjectRepository(Kategori)
    private kategoriRepository: Repository<Kategori>,
  ) {}

  async create(createKategoriDto: CreateKategoriDto): Promise<Kategori> {
    const kategori = this.kategoriRepository.create(createKategoriDto);
    return await this.kategoriRepository.save(kategori);
  }

  async findAll(): Promise<Kategori[]> {
    return await this.kategoriRepository.find();
  }

  async findOne(id: number): Promise<Kategori> {
    const kategori = await this.kategoriRepository.findOne({ where: { id } });
    if (!kategori) {
      throw new NotFoundException(`Kategori with ID ${id} not found`);
    }
    return kategori;
  }

  async update(id: number, updateKategoriDto: CreateKategoriDto): Promise<Kategori> {
    const kategori = await this.findOne(id);
    this.kategoriRepository.merge(kategori, updateKategoriDto);
    return await this.kategoriRepository.save(kategori);
  }

  async remove(id: number): Promise<void> {
    const result = await this.kategoriRepository.delete(id);
    if (result.affected === 0) {
      throw new NotFoundException(`Kategori with ID ${id} not found`);
    }
  }
}
