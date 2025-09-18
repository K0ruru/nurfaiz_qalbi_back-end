import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitialMigration1758136000521 implements MigrationInterface {
  name = 'InitialMigration1758136000521';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `CREATE TABLE \`barang\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nama_barang\` varchar(255) NOT NULL, \`kategori_id\` int NOT NULL, \`stok\` int NOT NULL, \`kelompok_barang\` varchar(255) NOT NULL, \`harga\` decimal(10,2) NOT NULL, PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `CREATE TABLE \`kategori\` (\`id\` int NOT NULL AUTO_INCREMENT, \`nama_kategori\` varchar(255) NOT NULL, UNIQUE INDEX \`IDX_448ff6c1a624dcdf3e8d6e9f4f\` (\`nama_kategori\`), PRIMARY KEY (\`id\`)) ENGINE=InnoDB`,
    );
    await queryRunner.query(
      `ALTER TABLE \`barang\` ADD CONSTRAINT \`FK_b27b285150f58b56265f04bb0f8\` FOREIGN KEY (\`kategori_id\`) REFERENCES \`kategori\`(\`id\`) ON DELETE NO ACTION ON UPDATE NO ACTION`,
    );
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(
      `ALTER TABLE \`barang\` DROP FOREIGN KEY \`FK_b27b285150f58b56265f04bb0f8\``,
    );
    await queryRunner.query(`DROP INDEX \`IDX_448ff6c1a624dcdf3e8d6e9f4f\` ON \`kategori\``);
    await queryRunner.query(`DROP TABLE \`kategori\``);
    await queryRunner.query(`DROP TABLE \`barang\``);
  }
}
