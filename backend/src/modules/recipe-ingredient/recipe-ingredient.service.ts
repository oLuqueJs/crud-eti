import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { RecipeIngredientEntity } from "./recipe-ingredient.entity";
import { CreateRecipeIngredientDTO } from "./dto/create-recipe-ingredient.dto";

@Injectable()
export class RecipeIngredientService {
    constructor(
        @InjectRepository(RecipeIngredientEntity)
        private readonly recipeIngredientRepo: Repository<RecipeIngredientEntity>
    ){}

    async create(dto: CreateRecipeIngredientDTO): Promise<RecipeIngredientEntity> {
        const exists = await this.recipeIngredientRepo.exists({
            where: { 
                ingredientId: dto.ingredientId,
                recipeId: dto.recipeId, 
            }
        })
        if (exists) throw new ConflictException('Relation already exists')
            
        const RecipeIngredient = this.recipeIngredientRepo.create(dto);
        return this.recipeIngredientRepo.save(RecipeIngredient);
    }

    async findAll(page = 1, limit = 10): Promise<[RecipeIngredientEntity[], number]> {
        const take = Math.min(Math.max(limit, 1), 100);
        const skip = (Math.max(page, 1) - 1) * take;

        return this.recipeIngredientRepo.findAndCount({
            skip,
            take,
            relations: { ingredient: true, recipe: true },
            order: { id: 'ASC'}
        })
    }

    async findOne(id: number): Promise<RecipeIngredientEntity> {
        const recipeIngredient = await this.recipeIngredientRepo.findOne({
            where: { id },
            relations: { ingredient: true, recipe: true },
            order: { id: 'ASC'}
        })
        if (!recipeIngredient) throw new NotFoundException('Recipeingredient not found');

        return recipeIngredient;
    }

    async remove(id: number): Promise<void> {
        const { affected } = await this.recipeIngredientRepo.delete(id);
        if (!affected) throw new NotFoundException('recipeIngredient not found');
    }
}