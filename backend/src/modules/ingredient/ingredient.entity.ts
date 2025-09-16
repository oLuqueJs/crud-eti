import { Column, CreateDateColumn, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn, Unique, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";
import { RecipeEntity } from "../recipe/recipe.entity";

@Entity('ingredient')
@Unique('uq_ingredient_per_recipe', ['recipe', 'name'])
export class IngredientEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', nullable: false})
    name: string;

    @ManyToOne(() => RecipeEntity, (r) => r.ingredients, { onDelete: 'CASCADE', nullable: false })
    @JoinColumn({ name: 'recipe_id' })
    recipe: Relation<RecipeEntity>

    @CreateDateColumn({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    updatedAt: Date;
}