import { ConflictException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { RecipeEntity } from "./recipe.entity";
import { RecipeIngredientService } from "../recipe-ingredient/recipe-ingredient.service";
import { IngredientService } from "../ingredient/ingredient.service";
import { CreateRecipeDTO } from "./dto/create-recipe.dto";
import { UpdateRecipeDTO } from "./dto/update-recipe.dto";

@Injectable()
export class RecipeService {
    constructor(
        @InjectRepository(RecipeEntity)
        private readonly recipeRepository: Repository<RecipeEntity>,
        private readonly recipeIngredientService: RecipeIngredientService,
        private readonly ingredientService: IngredientService,
    ){}

    async create(dto: CreateRecipeDTO): Promise<RecipeEntity> {
        const exists = await this.recipeRepository.exists({
            where: { name: dto.name }
        })

        if (exists) throw new ConflictException('Recipe already exists');

        const recipe = this.recipeRepository.create(dto);
        return this.recipeRepository.save(dto);
    }

    async findAll(page = 1, limit = 10): Promise<[RecipeEntity[], number]> {
        const take = Math.min(Math.max(limit, 1), 100);
        const skip = (Math.max(page, 1) - 1) * take;

        return this.recipeRepository.findAndCount({
            skip,
            take,
            relations: { recipeIngredients: true },
            order: { id: 'ASC'},
         });
    }

    async findOne(id: number): Promise<RecipeEntity> {
        const recipe = await this.recipeRepository.findOne({
            where: { id },
            relations: { recipeIngredients: true },
        })

        if (!recipe) throw new NotFoundException("REcipe notfound");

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
    }
}