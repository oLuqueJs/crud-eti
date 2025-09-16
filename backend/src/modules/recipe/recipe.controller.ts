import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from '@nestjs/common';
import { RecipeService } from './recipe.service';
import { CreateRecipeDTO } from './dto/create-recipe.dto';
import { UpdateRecipeDTO } from './dto/update-recipe.dto';

@Controller('recipes')
export class RecipeController {
  constructor(private readonly recipeService: RecipeService) {}

    @Post()
    create(@Body() dto: CreateRecipeDTO) {
        return this.recipeService.create(dto);
    }

    @Get()
    list(@Query('page') page = 1, @Query('limit') limit = 10) {
        return this.recipeService.findAll(Number(page), Number(limit));
    }

    @Get(':id')
    get(@Param('id', ParseIntPipe) id: number) {
        return this.recipeService.findOne(id);
    }

    @Patch(':id')
    update(@Param('id', ParseIntPipe) id: number, @Body() dto: UpdateRecipeDTO) {
        return this.recipeService.update(id, dto);
    }

    @Delete(':id')
    remove(@Param('id', ParseIntPipe) id: number) {
        return this.recipeService.remove(id);
    }

    @Post(':id/ingredients')
    addIngredient(
        @Param('id', ParseIntPipe) id: number,
        @Body() body: { name: string },
    ) {
        return this.recipeService.addIngredient(id, body.name);
    }

    @Delete(':id/ingredients/:ingredientId')
    removeIngredient(
        @Param('id', ParseIntPipe) id: number,
        @Param('ingredientId', ParseIntPipe) ingredientId: number,
    ) {
        return this.recipeService.removeIngredient(id, ingredientId);
    }
}