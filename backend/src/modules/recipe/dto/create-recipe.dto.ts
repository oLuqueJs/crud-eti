import { Type } from "class-transformer";
import { IsNotEmpty, IsNumber, IsOptional, IsString } from "class-validator";

export class CreateRecipeDTO {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNumber()
    @IsNotEmpty()
    @Type(() => Number)
    prepTime: number;

    @IsNumber()
    @IsOptional()
    approximateCost: number;
}