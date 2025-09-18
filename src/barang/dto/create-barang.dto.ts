import { IsNotEmpty, IsString, IsNumber, IsPositive, Min } from 'class-validator';

export class CreateBarangDto {
  @IsNotEmpty()
  @IsString()
  nama_barang: string;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  kategori_id: number;

  @IsNotEmpty()
  @IsNumber()
  @Min(0)
  stok: number;

  @IsNotEmpty()
  @IsString()
  kelompok_barang: string;

  @IsNotEmpty()
  @IsNumber()
  @IsPositive()
  harga: number;
}
