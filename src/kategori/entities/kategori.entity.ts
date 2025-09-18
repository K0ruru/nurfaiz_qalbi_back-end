import { Entity, Column, PrimaryGeneratedColumn, OneToMany } from 'typeorm';
import { IsNotEmpty, IsString } from 'class-validator';
import { Barang } from '../../barang/entities/barang.entity';

@Entity('kategori')
export class Kategori {
  @PrimaryGeneratedColumn()
  id: number;

  @Column({ unique: true })
  @IsNotEmpty()
  @IsString()
  nama_kategori: string;

  @OneToMany(() => Barang, barang => barang.kategori)
  barang: Barang[];
}
