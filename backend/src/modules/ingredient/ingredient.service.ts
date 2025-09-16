import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { Repository } from "typeorm";
import { IngredientEntity } from "./ingredient.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { CreateIngredientDTO } from "./dto/create-ingredient.dto";
import { UpdateIngredientDTO } from "./dto/update-ingredient.dto";
import { RecipeEntity } from "../recipe/recipe.entity";

@Injectable()
export class IngredientService {
    constructor(
        @InjectRepository(IngredientEntity)
        private readonly repository: Repository<IngredientEntity>,
        @InjectRepository(RecipeEntity)
        private readonly recipeRepository: Repository<RecipeEntity>
    ) {}

    async createForRecipe(recipeId: number, dto: CreateIngredientDTO): Promise<IngredientEntity> {
        const recipe = await this.recipeRepository.findOne({ where: { id: recipeId } });
        if (!recipe) throw new NotFoundException('Recipe not found');

        const exists = await this.repository.exists({
            where: { 
                name: dto.name,
                recipe: { id: recipeId }
            },
        });
        if (exists) throw new ConflictException('Ingredient already exists for this recipe');

        const ingredient = this.repository.create({ name: dto.name, recipe });
        return this.repository.save(ingredient);
    }

    async findAll(page = 1, limit = 10): Promise<[IngredientEntity[], number]> {
        const take = Math.min(Math.max(limit, 1), 100);
        const skip = (Math.max(page, 1) - 1) * take;

        return this.repository.findAndCount({
            skip,
            take,
            relations: ['recipe'],
            order: { id: `ASC`},
        });
    }

      async listByRecipe(recipeId: number, page = 1, limit = 10) {
        const take = Math.min(Math.max(limit, 1), 100);
        const skip = (Math.max(page, 1) - 1) * take;
        
        return this.repository.findAndCount({
            where: { recipe: { id: recipeId } },
            skip,
            take,
            order: { id: 'ASC' },
        });
    }


    async findOne(id: number): Promise<IngredientEntity> {
        const ingredient = await this.repository.findOne({
            where: { id },
            relations: ['recipe']
        });

        if (!ingredient) throw new NotFoundException('Ingredient not found');

        return ingredient;
    }

    async update(id: number, dto: UpdateIngredientDTO): Promise<IngredientEntity> {
        const ingredient = await this.findOne(id);

        if (dto.name && dto.name !== ingredient.name) {
        const taken = await this.repository.exists({
            where: { 
                name: dto.name, 
                recipe: { id: ingredient.recipe.id }
            },
        });
            if (taken) throw new ConflictException('Ingredient already exists for this recipe');
        }

        Object.assign(ingredient, dto);
        return this.repository.save(ingredient);
    }

    async remove(id: number): Promise<void> {
        const { affected } = await this.repository.delete(id);
        if (!affected) throw new NotFoundException('Ingredient not found');
    }
}