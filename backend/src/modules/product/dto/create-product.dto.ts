import {
  IsString,
  IsNotEmpty,
  IsOptional,
  IsInt,
  IsNumber,
  IsArray,
  IsBoolean,
} from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ description: '商品名称' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: '商品描述', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: '商品图片', type: [String], required: false })
  @IsArray()
  @IsOptional()
  images?: string[];

  @ApiProperty({ description: '商品价格' })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ description: '原价', required: false })
  @IsNumber()
  @IsOptional()
  originalPrice?: number;

  @ApiProperty({ description: '分类ID' })
  @IsInt()
  @IsNotEmpty()
  categoryId: number;

  @ApiProperty({ description: '尺码库存', required: false, example: [{ size: '120', stock: 100 }] })
  @IsOptional()
  sizes?: { size: string; stock: number }[];

  @ApiProperty({ description: '总库存' })
  @IsInt()
  @IsNotEmpty()
  stock: number;

  @ApiProperty({ description: '是否推荐', required: false })
  @IsBoolean()
  @IsOptional()
  isRecommended?: boolean;

  @ApiProperty({ description: '排序', required: false })
  @IsInt()
  @IsOptional()
  sortOrder?: number;
}
