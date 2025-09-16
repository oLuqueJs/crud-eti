import { PartialType } from "@nestjs/swagger";
import { CreateRecipeDTO } from "./create-recipe.dto";

export class UpdateRecipeDTO extends PartialType(CreateRecipeDTO) {

}