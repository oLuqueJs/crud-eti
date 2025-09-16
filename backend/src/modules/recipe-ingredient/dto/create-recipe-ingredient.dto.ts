import { IsIn, IsInt, IsNotEmpty } from "class-validator"

export class CreateRecipeIngredientDTO {
    @IsInt()
    @IsNotEmpty()
    recipeId: number;

    @IsInt()
    @IsNotEmpty()
    ingredientId: number;
}