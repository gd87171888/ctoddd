import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Cart } from './entities/cart.entity';
import { AddToCartDto } from './dto/add-to-cart.dto';

@Injectable()
export class CartService {
  constructor(
    @InjectRepository(Cart)
    private cartRepository: Repository<Cart>,
  ) {}

  async addToCart(userId: number, addToCartDto: AddToCartDto): Promise<Cart> {
    const existingItem = await this.cartRepository.findOne({
      where: {
        userId,
        productId: addToCartDto.productId,
        size: addToCartDto.size,
      },
    });

    if (existingItem) {
      existingItem.quantity += addToCartDto.quantity;
      return this.cartRepository.save(existingItem);
    }

    const cartItem = this.cartRepository.create({
      userId,
      ...addToCartDto,
    });
    return this.cartRepository.save(cartItem);
  }

  async findByUser(userId: number) {
    return this.cartRepository.find({
      where: { userId },
      relations: ['product', 'product.category'],
      order: { createdAt: 'DESC' },
    });
  }

  async updateQuantity(
    id: number,
    userId: number,
    quantity: number,
  ): Promise<Cart> {
    const cartItem = await this.cartRepository.findOne({
      where: { id, userId },
    });
    if (!cartItem) {
      throw new NotFoundException('购物车项不存在');
    }
    cartItem.quantity = quantity;
    return this.cartRepository.save(cartItem);
  }

  async toggleSelect(id: number, userId: number): Promise<Cart> {
    const cartItem = await this.cartRepository.findOne({
      where: { id, userId },
    });
    if (!cartItem) {
      throw new NotFoundException('购物车项不存在');
    }
    cartItem.isSelected = !cartItem.isSelected;
    return this.cartRepository.save(cartItem);
  }

  async remove(id: number, userId: number): Promise<void> {
    const result = await this.cartRepository.delete({ id, userId });
    if (result.affected === 0) {
      throw new NotFoundException('购物车项不存在');
    }
  }

  async clearSelected(userId: number): Promise<void> {
    await this.cartRepository.delete({ userId, isSelected: true });
  }
}
