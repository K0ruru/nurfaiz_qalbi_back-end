import { DataSource } from 'typeorm';
import { Kategori } from '../kategori/entities/kategori.entity';
import { Barang } from '../barang/entities/barang.entity';
import * as dotenv from 'dotenv';

dotenv.config();

const dataSource = new DataSource({
  type: 'mysql',
  host: process.env.DB_HOST,
  port: parseInt(process.env.DB_PORT || '3306'),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASSWORD,
  database: process.env.DB_NAME,
  entities: [Kategori, Barang],
});

async function seed() {
  try {
    await dataSource.initialize();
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
        console.log(`Created kategori: ${kategori.nama_kategori}`);
      } else {
        console.log(`Kategori already exists: ${kategori.nama_kategori}`);
      }
    }

    console.log('Seeding completed successfully');
  } catch (error) {
    console.error('Error seeding database:', error);
  } finally {
    await dataSource.destroy();
  }
}

void seed();
