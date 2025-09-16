import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { IngredientEntity } from "./ingredient.entity";
import { IngredientController } from "./ingredient.controller";
import { IngredientService } from "./ingredient.service";
import { RecipeEntity } from "../recipe/recipe.entity";

@Module({
    imports: [
        TypeOrmModule.forFeature([IngredientEntity, RecipeEntity]),
    ],
    controllers: [IngredientController],
    providers: [IngredientService],
    exports: [IngredientService],
})
export class IngredientModule{}