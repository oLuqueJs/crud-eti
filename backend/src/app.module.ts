import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { RecipeEntity } from './modules/recipe/recipe.entity';
import { IngredientEntity } from './modules/ingredient/ingredient.entity';
import { join } from 'path';
import { RecipeModule } from './modules/recipe/recipe.module';
import { IngredientModule } from './modules/ingredient/ingredient.module';

const isDocker = process.env.IN_DOCKER === 'true';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
      envFilePath: isDocker ? ['.env.docker', '.env'] : ['.env', '.env.docker'],
    }),
    TypeOrmModule.forRoot({
      type: 'postgres',
      host: process.env.DB_HOST,
      port: Number(process.env.DB_PORT || 5432),
      username: process.env.DB_USERNAME,
      password: process.env.DB_PASS,
      database: process.env.DB_NAME,
      autoLoadEntities: true,
      entities: [RecipeEntity, IngredientEntity],
      migrationsRun: true,
      migrations: [join(__dirname, 'migrations', '*.js')],
      synchronize: false,
      logging: false,
    }),
      RecipeModule,
      IngredientModule,
    ],
    controllers: [],
    providers: [],
})
export class AppModule {}
