import { MigrationInterface, QueryRunner } from "typeorm";

export class V1__initialMigration1757964415455 implements MigrationInterface {

    /**
     * R: ingredient <--> recipe (1:n)
     */

    public async up(queryRunner: QueryRunner): Promise<void> {

        await queryRunner.query(`
            CREATE TABLE ingredient(
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
            );
        `);

        await queryRunner.query(`
            CREATE TABLE recipe(
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL UNIQUE,
                preparation_ime INTEGER NOT NULL,
                approximate_cost NUMERIC(3,2) DEFAULT 0.00,
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP 
            );
        `);

        await queryRunner.query(`
            CREATE TABLE recipe_ingredient(
                id SERIAL PRIMARY KEY,
                recipe_id INTEGER NOT NULL REFERENCES recipe(id) ON DELETE CASCADE,
                ingredient_id INTEGER NOT NULL REFERENCES ingredient(id)
                created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,

                CONSTRAINT "unique_recipe_ingredient" UNIQUE (recipe_id, ingredient_id)
            );
        `);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS recipe_ingredient`)
        await queryRunner.query(`DROP TABLE IF EXISTS recipe;`);
        await queryRunner.query(`DROP TABLE IF EXISTS ingredient;`);
    }

}
