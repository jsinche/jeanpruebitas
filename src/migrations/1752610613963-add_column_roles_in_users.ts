import { MigrationInterface, QueryRunner } from "typeorm";

export class AddColumnRolesInUsers1752610613963 implements MigrationInterface {
    name = 'AddColumnRolesInUsers1752610613963'

    public async up(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" ADD "roles" text array NOT NULL DEFAULT '{user}'`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`ALTER TABLE "users" DROP COLUMN "roles"`);
    }

}
