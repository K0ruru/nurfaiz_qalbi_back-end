import { Entity, Column, PrimaryGeneratedColumn, ManyToOne, JoinColumn } from 'typeorm';
import { IsNotEmpty, IsString, IsNumber, IsPositive, Min } from 'class-validator';
import { Kategori } from '../../kategori/entities/kategori.entity';

@Entity('barang')
export class Barang {
  @PrimaryGeneratedColumn()
  id: number;

  @Column()
  @IsNotEmpty()
  @IsString()
  nama_barang: string;

  @Column()
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  kategori_id: number;

  @Column()
  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  stok: number;

  @Column()
  @IsNotEmpty()
  @IsString()
  kelompok_barang: string;

  @Column('decimal', { precision: 10, scale: 2 })
  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  harga: number;

  @ManyToOne(() => Kategori, kategori => kategori.barang)
  @JoinColumn({ name: 'kategori_id' })
  kategori: Kategori;
}
