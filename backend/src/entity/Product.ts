import {
  Entity,
  PrimaryGeneratedColumn,
  Column,
  CreateDateColumn,
  Unique,
  Index,
} from "typeorm";

@Entity("products")
@Unique(["article"])
export class Product {
  @PrimaryGeneratedColumn()
  id!: number;

  @Index()
  @Column({ type: "varchar", length: 100 })
  article!: string; // уникальный артикул

  @Column({ type: "varchar", length: 200 })
  name!: string; // обязательное

  @Column({ type: "integer" })
  price!: number; // > 0 (храним целым числом для простоты)

  @Column({ type: "integer", default: 0 })
  quantity!: number; // >= 0

  @CreateDateColumn()
  createdAt!: Date;
}
