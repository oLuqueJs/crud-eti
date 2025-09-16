import { Column, CreateDateColumn, Entity, ManyToMany, ManyToOne, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import { Timestamp } from "typeorm/browser";
import { RecipeIngredientEntity } from "../recipe-ingredient/recipe-ingredient.entity";
import type { Relation } from "typeorm";

@Entity('ingredient')
export class IngredientEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'string', nullable: false})
    name: string;

    @OneToMany(() => RecipeIngredientEntity, (ri) => ri.ingredientId)
    recipeIngredients: Relation<RecipeIngredientEntity[]>;

    @CreateDateColumn({ name: 'created_at'})
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at'})
    updatedAt: Date;
}