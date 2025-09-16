import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { IngredientEntity } from "../ingredient/ingredient.entity";
import type { Relation } from "typeorm";
import { RecipeEntity } from "../recipe/recipe.entity";
import { Timestamp } from "typeorm/browser";

@Entity('recipe_ingredient')
export class RecipeIngredientEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ name: 'recipe_id', type: 'int'})
    recipeId: number;

    @Column({ name: 'ingredient_id', type: 'int'})
    ingredientId: number;

    @ManyToOne(() => IngredientEntity, (ig) => ig.recipeIngredients, {onDelete: 'CASCADE'})
    @JoinColumn({ name: 'ingredient_id' })
    ingredient: Relation<IngredientEntity>

    @ManyToOne(() => RecipeEntity, (re) => re.recipeIngredients, { onDelete: 'CASCADE'})
    @JoinColumn({ name: 'recipe_id' })
    recipe: Relation<RecipeEntity>

    @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
    updatedAt: Date;
}