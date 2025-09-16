import { Body, Controller, DefaultValuePipe, Delete, Get, Param, ParseIntPipe, Patch, Post, Query } from "@nestjs/common";
import { IngredientService } from "./ingredient.service";
import { CreateIngredientDTO } from "./dto/create-ingredient.dto";
import { UpdateIngredientDTO } from "./dto/update-ingredient.dto";

@Controller('ingredient')
export class IngredientController {
    constructor(
        private readonly ingredientService: IngredientService
    ) {}

    @Post()
    async create(@Body() dto: CreateIngredientDTO) {
        return await this.ingredientService.create(dto);
    }

    @Get()
    async list(
        @Query('page', new DefaultValuePipe(1), ParseIntPipe) page: number,
        @Query('limit', new DefaultValuePipe(10), ParseIntPipe) limit: number,
    ) {
        const [data, total] = await this.ingredientService.findAll(page, limit);
        return { data, meta: { total, page, limit } }
    }

    @Get(':id')
    async get(@Param('id', ParseIntPipe) id: number) {
        return await this.ingredientService.findOne(id);
    }

    @Patch(':id')
    async update(
        @Param('id', ParseIntPipe) id: number,
        @Body() dto: UpdateIngredientDTO,
    ) {
        return await this.ingredientService.update(id, dto);
    }

    @Delete(':id')
    remove(@
        Param('id', ParseIntPipe) id: number
    ) {
        return this.ingredientService.remove(id);
    }


}