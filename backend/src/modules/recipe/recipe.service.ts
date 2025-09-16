import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { RecipeEntity } from "./recipe.entity";
import { CreateRecipeDTO } from "./dto/create-recipe.dto";
import { UpdateRecipeDTO } from "./dto/update-recipe.dto";
import { IngredientEntity } from "../ingredient/ingredient.entity";

@Injectable()
export class RecipeService {
    constructor(
        @InjectRepository(RecipeEntity)
        private readonly recipeRepository: Repository<RecipeEntity>,
        @InjectRepository(IngredientEntity)
        private readonly ingredientRepository: Repository<IngredientEntity>,
    ){}

    async create(dto: CreateRecipeDTO): Promise<RecipeEntity> {
        const exists = await this.recipeRepository.exists({
            where: { name: dto.name }
        })

        if (exists) throw new ConflictException('Recipe already exists');

        const recipe = this.recipeRepository.create(dto);
        return this.recipeRepository.save(recipe);
    }

    async findAll(page = 1, limit = 10): Promise<[RecipeEntity[], number]> {
        const take = Math.min(Math.max(limit, 1), 100);
        const skip = (Math.max(page, 1) - 1) * take;

        return this.recipeRepository.findAndCount({
            skip,
            take,
            order: { id: 'ASC'},
            relations: ['ingredients'],
         });
    }

    async findOne(id: number): Promise<RecipeEntity> {
        const recipe = await this.recipeRepository.findOne({
            where: { id },
        })

        if (!recipe) throw new NotFoundException("Recipe notfound");

        return recipe;
    }

    async update(id: number, dto: UpdateRecipeDTO): Promise<RecipeEntity> {
        const recipe = await this.findOne(id);
        if (dto.name && dto.name !== recipe.name) {
            const taken = await this.recipeRepository.exists({
                where: { name: dto.name },
            })

            if (taken) throw new ConflictException('Recipe already exists')
        }

        Object.assign(recipe, dto);
        return this.recipeRepository.save(recipe);
    }

    async remove(id: number): Promise<void> {
        const { affected } = await this.recipeRepository.delete(id);
        if (!affected) throw new NotFoundException('Recipe not found');
    }

    async addIngredient(recipeId: number, name: string): Promise<IngredientEntity> {
        const recipe = await this.findOne(recipeId);
        const exists = await this.ingredientRepository.exists({ where: { name, recipe: { id: recipeId } } });
        
        if (exists) throw new ConflictException('Ingredient already exists for this recipe');
        
        const ing = this.ingredientRepository.create({ name, recipe });
        return this.ingredientRepository.save(ing);
    }

    async removeIngredient(recipeId: number, ingredientId: number): Promise<void> {
        const ing = await this.ingredientRepository.findOne({
            where: { id: ingredientId, recipe: { id: recipeId } },
        });

        if (!ing) throw new NotFoundException('Ingredient not found in this recipe');
        await this.ingredientRepository.remove(ing);
    }
}
