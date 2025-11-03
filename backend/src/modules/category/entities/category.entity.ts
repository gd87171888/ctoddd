import { Entity, Column, ManyToOne, JoinColumn, OneToMany } from 'typeorm';
import { BaseEntity } from '@/common/entities/base.entity';
import { School } from '@/modules/school/entities/school.entity';
import { Product } from '@/modules/product/entities/product.entity';

@Entity('categories')
export class Category extends BaseEntity {
  @Column()
  name: string;

  @Column({ nullable: true })
  description: string;

  @Column({ nullable: true })
  image: string;

  @Column({ name: 'school_id' })
  schoolId: number;

  @Column({ type: 'int', default: 0, name: 'sort_order' })
  sortOrder: number;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @ManyToOne(() => School, (school) => school.categories)
  @JoinColumn({ name: 'school_id' })
  school: School;

  @OneToMany(() => Product, (product) => product.category)
  products: Product[];
}
