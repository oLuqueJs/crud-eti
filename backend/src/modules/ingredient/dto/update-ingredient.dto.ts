import { PartialType } from "@nestjs/swagger";
import { CreateIngredientDTO } from "./create-ingredient.dto";

export class UpdateIngredientDTO extends PartialType(CreateIngredientDTO) {
}