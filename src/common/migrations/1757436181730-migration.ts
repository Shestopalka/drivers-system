import { MigrationInterface, QueryRunner } from "typeorm";

export class Migration1757436181730 implements MigrationInterface {
    name = 'Migration1757436181730'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "userProfileId" integer`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "UQ_c6c71bce0bd3f70fc754b8ab61d" UNIQUE ("userProfileId")`);
        await queryRunner.query(`ALTER TABLE "users" ADD CONSTRAINT "FK_c6c71bce0bd3f70fc754b8ab61d" FOREIGN KEY ("userProfileId") REFERENCES "profile"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "FK_c6c71bce0bd3f70fc754b8ab61d"`);
        await queryRunner.query(`ALTER TABLE "users" DROP CONSTRAINT "UQ_c6c71bce0bd3f70fc754b8ab61d"`);
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "userProfileId"`);
    }

}
