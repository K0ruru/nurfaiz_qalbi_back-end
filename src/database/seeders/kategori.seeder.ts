import { Seeder } from 'typeorm-extension';
import { DataSource } from 'typeorm';
import { Kategori } from '../../kategori/entities/kategori.entity';

export default class KategoriSeeder implements Seeder {
  public async run(dataSource: DataSource): Promise<void> {
    const repository = dataSource.getRepository(Kategori);

    const kategoris = [
      { nama_kategori: 'Elektronik' },
      { nama_kategori: 'Pakaian' },
      { nama_kategori: 'Makanan' },
      { nama_kategori: 'Minuman' },
      { nama_kategori: 'Peralatan Rumah Tangga' },
    ];

    for (const kategori of kategoris) {
      const existing = await repository.findOne({
        where: { nama_kategori: kategori.nama_kategori },
      });

      if (!existing) {
        await repository.save(repository.create(kategori));
      }
    }
  }
}
