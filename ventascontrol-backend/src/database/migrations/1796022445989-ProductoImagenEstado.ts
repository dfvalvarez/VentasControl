import { MigrationInterface, QueryRunner } from 'typeorm';

export class ProductoImagenEstado1796022445989 implements MigrationInterface {
  name = 'ProductoImagenEstado1796022445989';

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "productos" ADD "image" varchar(250)');
    await queryRunner.query('ALTER TABLE "productos" ADD "estado" boolean NOT NULL DEFAULT true');
    await queryRunner.query('ALTER TABLE "productos" ALTER COLUMN "descripcion" TYPE text');
    await queryRunner.query('ALTER TABLE "categorias" ALTER COLUMN "descripcion" TYPE text');
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query('ALTER TABLE "categorias" ALTER COLUMN "descripcion" TYPE varchar');
    await queryRunner.query('ALTER TABLE "productos" ALTER COLUMN "descripcion" TYPE varchar');
    await queryRunner.query('ALTER TABLE "productos" DROP COLUMN "estado"');
    await queryRunner.query('ALTER TABLE "productos" DROP COLUMN "image"');
  }
}
