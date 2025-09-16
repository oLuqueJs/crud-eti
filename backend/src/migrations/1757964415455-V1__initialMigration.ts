import { MigrationInterface, QueryRunner } from "typeorm";

export class V1__initialMigration1757964415455 implements MigrationInterface {

    /**
     * R: recipe <--> ingredient (1:n)
     */

    public async up(queryRunner: QueryRunner): Promise<void> {

        await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS recipe (
                id SERIAL PRIMARY KEY,
                name VARCHAR(255) NOT NULL UNIQUE,
                preparation_time INTEGER NOT NULL,
                approximate_cost NUMERIC(10,2) NOT NULL DEFAULT 0.00,
                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
            );
        `);

            await queryRunner.query(`
            CREATE TABLE IF NOT EXISTS ingredient (
                id SERIAL PRIMARY KEY,
                recipe_id INTEGER NOT NULL,
                name VARCHAR(255) NOT NULL,
                created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
                CONSTRAINT fk_ingredient_recipe
                FOREIGN KEY (recipe_id) REFERENCES recipe(id) ON DELETE CASCADE,
                CONSTRAINT uq_ingredient_per_recipe UNIQUE (recipe_id, name)
            );
        `);

        await queryRunner.query(`CREATE INDEX IF NOT EXISTS idx_ingredient_recipe ON ingredient(recipe_id);`);
    }

    public async down(queryRunner: QueryRunner): Promise<void> {
        await queryRunner.query(`DROP TABLE IF EXISTS ingredient;`);
        await queryRunner.query(`DROP TABLE IF EXISTS recipe;`);
    }

}
