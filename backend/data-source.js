import 'dotenv/config';
import { DataSource } from 'typeorm';
import { join } from 'path';
import { RecipeEntity } from '../../modules/recipe/recipe.entity';
import { IngredientEntity } from '../../modules/ingredient/ingredient.entity';

const isDocker = process.env.IN_DOCKER === 'true';
if (isDocker) {
  require('dotenv').config({ path: '.env.docker' });
} else {
  require('dotenv').config({ path: '.env.local' });
}

export default new DataSource({
  type: 'postgres',
  host: process.env.DB_HOST,
  port: Number(process.env.DB_PORT || 5432),
  username: process.env.DB_USERNAME,
  password: process.env.DB_PASS,
  database: process.env.DB_NAME,
  entities: [RecipeEntity, IngredientEntity],
  migrations: [join(__dirname, 'migrations', '*{.ts,.js}')],
  synchronize: false,
  logging: false,
});
