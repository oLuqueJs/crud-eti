import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RecipeEntity } from "./recipe.entity";
import { IngredientEntity } from "../ingredient/ingredient.entity";
import { RecipeController } from "./recipe.controller";
import { RecipeService } from "./recipe.service";

@Module({
  imports: [
    TypeOrmModule.forFeature([RecipeEntity, IngredientEntity]),
  ],
  controllers: [RecipeController],
  providers: [RecipeService],
  exports: [RecipeService],
})
export class RecipeModule {}
