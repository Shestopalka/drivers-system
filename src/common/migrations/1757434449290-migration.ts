import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1757434449290 implements MigrationInterface {
    name = 'Migration1757434449290'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "isDriver" boolean NOT NULL DEFAULT false`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "isDriver"`);
    }

}
