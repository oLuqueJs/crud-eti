import { Column, CreateDateColumn, Entity, JoinTable, ManyToMany, OneToMany, PrimaryGeneratedColumn, UpdateDateColumn } from "typeorm";
import type { Relation } from "typeorm";
import { IngredientEntity } from "../ingredient/ingredient.entity";

@Entity('recipe')
export class RecipeEntity {
    @PrimaryGeneratedColumn()
    id: number;

    @Column({ type: 'varchar', length: 255, unique: true })
    name: string;

    @Column({ name: 'preparation_time', type: 'integer' })
    prepTime: number;

    @Column({ name: 'approximate_cost', type: 'numeric', precision: 10, scale: 2, default: 0 })
    approximateCost: number;

    @CreateDateColumn({ name: 'created_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP'})
    createdAt: Date;

    @UpdateDateColumn({ name: 'updated_at', type: 'timestamp', default: () => 'CURRENT_TIMESTAMP' })
    updatedAt: Date;

    @OneToMany(() => IngredientEntity, (i) => i.recipe, { eager: true })
    ingredients: Relation<IngredientEntity[]>;
}