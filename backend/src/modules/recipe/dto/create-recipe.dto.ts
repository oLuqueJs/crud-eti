import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateRecipeDTO {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @IsNotEmpty()
    prepTime: number;

    @IsNumber()
    @IsOptional()
    approximateCost: number;
}