import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";
import { RecipeIngredientEntity } from "../recipe-ingredient/recipe-ingredient.entity";

@Entity('recipe')
export class RecipeEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column()
    name: string;

    @Column({ name: 'preparation_time', nullable: false })
    prepTime: number;

    @Column({ name: 'aproximate_cost'})
    approximateCost: number;

    @OneToMany(() => RecipeIngredientEntity, (ri) => ri.recipeId)
    recipeIngredients: Relation<RecipeIngredientEntity[]>

    @CreateDateColumn({ name: 'created_at', type: 'timestamp' })
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp' })
    updatedAt: Date;
}