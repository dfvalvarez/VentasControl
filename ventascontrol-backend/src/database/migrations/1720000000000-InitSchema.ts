import { MigrationInterface, QueryRunner } from 'typeorm';

export class InitSchema1720000000000 implements MigrationInterface {
  name = 'InitSchema1720000000000';

  public async up(queryRunner: QueryRunner): Promise<void> {
    // 1) perfiles (no depende de nadie)
    await queryRunner.query(`
      CREATE TABLE "perfiles" (
        "id" SERIAL PRIMARY KEY,
        "telefono" varchar,
        "direccion" varchar,
        "fotoUrl" varchar
      )
    `);

    // 2) usuarios -- relacion 1 a 1 con perfiles (FK perfil_id, unica)
    await queryRunner.query(`
      CREATE TYPE "usuarios_rol_enum" AS ENUM ('administrador', 'vendedor')
    `);
    await queryRunner.query(`
      CREATE TABLE "usuarios" (
        "id" SERIAL PRIMARY KEY,
        "nombre" varchar(100) NOT NULL,
        "email" varchar NOT NULL UNIQUE,
        "password" varchar NOT NULL,
        "rol" "usuarios_rol_enum" NOT NULL DEFAULT 'vendedor',
        "perfil_id" integer UNIQUE,
        CONSTRAINT "FK_usuarios_perfil" FOREIGN KEY ("perfil_id")
          REFERENCES "perfiles"("id") ON DELETE SET NULL
      )
    `);

    // 3) categorias (no depende de nadie)
    await queryRunner.query(`
      CREATE TABLE "categorias" (
        "id" SERIAL PRIMARY KEY,
        "nombre" varchar(100) NOT NULL,
        "descripcion" varchar
      )
    `);

    // 4) productos -- relacion N a 1 con categorias
    await queryRunner.query(`
      CREATE TABLE "productos" (
        "id" SERIAL PRIMARY KEY,
        "nombre" varchar(150) NOT NULL,
        "descripcion" varchar,
        "precio" decimal(10,2) NOT NULL,
        "stock" integer NOT NULL DEFAULT 0,
        "categoria_id" integer,
        CONSTRAINT "FK_productos_categoria" FOREIGN KEY ("categoria_id")
          REFERENCES "categorias"("id") ON DELETE SET NULL
      )
    `);

    // 5) ventas -- relacion N a 1 con usuarios
    await queryRunner.query(`
      CREATE TABLE "ventas" (
        "id" SERIAL PRIMARY KEY,
        "fecha" TIMESTAMP NOT NULL DEFAULT now(),
        "total" decimal(10,2) NOT NULL,
        "usuario_id" integer,
        CONSTRAINT "FK_ventas_usuario" FOREIGN KEY ("usuario_id")
          REFERENCES "usuarios"("id") ON DELETE SET NULL
      )
    `);

    // 6) detalle_ventas -- tabla intermedia N a M entre ventas y productos
    await queryRunner.query(`
      CREATE TABLE "detalle_ventas" (
        "id" SERIAL PRIMARY KEY,
        "cantidad" integer NOT NULL,
        "precio_unitario" decimal(10,2) NOT NULL,
        "subtotal" decimal(10,2) NOT NULL,
        "venta_id" integer,
        "producto_id" integer,
        CONSTRAINT "FK_detalle_venta" FOREIGN KEY ("venta_id")
          REFERENCES "ventas"("id") ON DELETE CASCADE,
        CONSTRAINT "FK_detalle_producto" FOREIGN KEY ("producto_id")
          REFERENCES "productos"("id") ON DELETE CASCADE
      )
    `);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`DROP TABLE "detalle_ventas"`);
    await queryRunner.query(`DROP TABLE "ventas"`);
    await queryRunner.query(`DROP TABLE "productos"`);
    await queryRunner.query(`DROP TABLE "categorias"`);
    await queryRunner.query(`DROP TABLE "usuarios"`);
    await queryRunner.query(`DROP TYPE "usuarios_rol_enum"`);
    await queryRunner.query(`DROP TABLE "perfiles"`);
  }
}
