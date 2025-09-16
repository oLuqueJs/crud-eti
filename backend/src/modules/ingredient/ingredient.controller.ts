import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query } from "@nestjs/common";
import { IngredientService } from "./ingredient.service";
import { CreateIngredientDTO } from "./dto/create-ingredient.dto";

@Controller('recipes/:recipeId/ingredients')
export class IngredientController {
    constructor(
        private readonly ingredientService: IngredientService
    ) {}

    @Post()
    create(
        @Param('recipeId', ParseIntPipe) recipeId: number,
        @Body() dto: CreateIngredientDTO,
    ) {
        return this.ingredientService.createForRecipe(recipeId, dto);
    }


    @Get()
    list(
        @Param('recipeId', ParseIntPipe) recipeId: number,
        @Query('page') page = 1,
        @Query('limit') limit = 10,
    ) {
        return this.ingredientService.listByRecipe(recipeId, Number(page), Number(limit));
    }

    @Get(':id')
    async get(@Param('id', ParseIntPipe) id: number) {
        return await this.ingredientService.findOne(id);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.ingredientService.remove(id);
    }

}