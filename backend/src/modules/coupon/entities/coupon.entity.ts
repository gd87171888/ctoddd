import { Entity, Column } from 'typeorm';
import { BaseEntity } from '@/common/entities/base.entity';

export enum CouponType {
  FIXED = 'fixed',
  PERCENTAGE = 'percentage',
}

@Entity('coupons')
export class Coupon extends BaseEntity {
  @Column()
  name: string;

  @Column({ type: 'text', nullable: true })
  description: string;

  @Column({
    type: 'enum',
    enum: CouponType,
  })
  type: CouponType;

  @Column({ type: 'decimal', precision: 10, scale: 2 })
  value: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, name: 'min_amount' })
  minAmount: number;

  @Column({ type: 'int', name: 'total_quantity' })
  totalQuantity: number;

  @Column({ type: 'int', default: 0, name: 'used_quantity' })
  usedQuantity: number;

  @Column({ type: 'datetime', name: 'start_time' })
  startTime: Date;

  @Column({ type: 'datetime', name: 'end_time' })
  endTime: Date;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;
}
