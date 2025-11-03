import { Entity, Column, OneToMany } from 'typeorm';
import { BaseEntity } from '@/common/entities/base.entity';
import { Order } from '@/modules/order/entities/order.entity';
import { Address } from '@/modules/address/entities/address.entity';
import { Cart } from '@/modules/cart/entities/cart.entity';

export enum UserRole {
  USER = 'user',
  ADMIN = 'admin',
  SCHOOL_ADMIN = 'school_admin',
}

export enum MemberLevel {
  NORMAL = 'normal',
  SILVER = 'silver',
  GOLD = 'gold',
  PLATINUM = 'platinum',
}

@Entity('users')
export class User extends BaseEntity {
  @Column({ unique: true })
  phone: string;

  @Column({ nullable: true })
  password: string;

  @Column({ nullable: true })
  nickname: string;

  @Column({ nullable: true })
  avatar: string;

  @Column({ nullable: true, name: 'wechat_openid' })
  wechatOpenid: string;

  @Column({
    type: 'enum',
    enum: UserRole,
    default: UserRole.USER,
  })
  role: UserRole;

  @Column({
    type: 'enum',
    enum: MemberLevel,
    default: MemberLevel.NORMAL,
    name: 'member_level',
  })
  memberLevel: MemberLevel;

  @Column({ type: 'int', default: 0 })
  points: number;

  @Column({ type: 'decimal', precision: 10, scale: 2, default: 0, name: 'total_spent' })
  totalSpent: number;

  @Column({ type: 'boolean', default: true, name: 'is_active' })
  isActive: boolean;

  @OneToMany(() => Order, (order) => order.user)
  orders: Order[];

  @OneToMany(() => Address, (address) => address.user)
  addresses: Address[];

  @OneToMany(() => Cart, (cart) => cart.user)
  cartItems: Cart[];
}
