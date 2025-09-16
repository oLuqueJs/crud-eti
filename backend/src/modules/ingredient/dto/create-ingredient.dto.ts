import { IsNotEmpty, IsString } from "class-validator";

export class CreateIngredientDTO {
    @IsString()
    @IsNotEmpty()
    name: string;
}