import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository, Like } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';

@Injectable()
export class ProductService {
  constructor(
    @InjectRepository(Product)
    private productRepository: Repository<Product>,
  ) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    const product = this.productRepository.create(createProductDto);
    return this.productRepository.save(product);
  }

  async findAll(
    page = 1,
    limit = 10,
    categoryId?: number,
    keyword?: string,
    isRecommended?: boolean,
  ) {
    const where: any = { isActive: true };
    if (categoryId) {
      where.categoryId = categoryId;
    }
    if (keyword) {
      where.name = Like(`%${keyword}%`);
    }
    if (isRecommended !== undefined) {
      where.isRecommended = isRecommended;
    }

    const [products, total] = await this.productRepository.findAndCount({
      where,
      relations: ['category', 'category.school'],
      skip: (page - 1) * limit,
      take: limit,
      order: { sortOrder: 'ASC', sales: 'DESC', createdAt: 'DESC' },
    });

    return {
      data: products,
      total,
      page,
      limit,
    };
  }

  async findRecommended(limit = 10) {
    return this.productRepository.find({
      where: { isRecommended: true, isActive: true },
      relations: ['category', 'category.school'],
      take: limit,
      order: { sortOrder: 'ASC', sales: 'DESC' },
    });
  }

  async findOne(id: number): Promise<Product> {
    const product = await this.productRepository.findOne({
      where: { id },
      relations: ['category', 'category.school'],
    });
    if (!product) {
      throw new NotFoundException('商品不存在');
    }
    return product;
  }

  async update(id: number, updateProductDto: UpdateProductDto): Promise<Product> {
    await this.findOne(id);
    await this.productRepository.update(id, updateProductDto);
    return this.findOne(id);
  }

  async remove(id: number): Promise<void> {
    await this.findOne(id);
    await this.productRepository.delete(id);
  }

  async updateStock(id: number, quantity: number): Promise<void> {
    const product = await this.findOne(id);
    product.stock += quantity;
    await this.productRepository.save(product);
  }

  async incrementSales(id: number, quantity: number): Promise<void> {
    const product = await this.findOne(id);
    product.sales += quantity;
    await this.productRepository.save(product);
  }
}
