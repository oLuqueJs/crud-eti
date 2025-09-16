import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { IngredientEntity } from "./ingredient.entity";
import { RecipeIngredientService } from "../recipe-ingredient/recipe-ingredient.service";
import { IngredientController } from "./ingredient.controller";
import { IngredientService } from "./ingredient.service";

@Module({
    imports: [
        TypeOrmModule.forFeature([IngredientEntity]),
    ],
    exports: [IngredientService],
    providers: [IngredientService],
    controllers: [IngredientController]
})
export class IngredientModule{}