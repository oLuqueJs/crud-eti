import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { RecipeIngredientEntity } from "./recipe-ingredient.entity";
import { RecipeIngredientService } from "./recipe-ingredient.service";

Module({
    imports:[TypeOrmModule.forFeature([RecipeIngredientEntity])],
    exports:[RecipeIngredientService],
    providers:[RecipeIngredientService],
    controllers:[]
})
export class RecipeIngredientModule {}