import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsOptional,
  IsArray,
  ValidateNested,
  IsInt,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';

class OrderItemDto {
  @ApiProperty({ description: '商品ID' })
  @IsInt()
  @IsNotEmpty()
  productId: number;

  @ApiProperty({ description: '商品名称' })
  @IsString()
  @IsNotEmpty()
  productName: string;

  @ApiProperty({ description: '商品图片' })
  @IsString()
  @IsNotEmpty()
  productImage: string;

  @ApiProperty({ description: '价格' })
  @IsNumber()
  @IsNotEmpty()
  price: number;

  @ApiProperty({ description: '数量' })
  @IsInt()
  @IsNotEmpty()
  quantity: number;

  @ApiProperty({ description: '尺码', required: false })
  @IsString()
  @IsOptional()
  size?: string;

  @ApiProperty({ description: '小计' })
  @IsNumber()
  @IsNotEmpty()
  subtotal: number;
}

export class CreateOrderDto {
  @ApiProperty({ description: '订单总额' })
  @IsNumber()
  @IsNotEmpty()
  totalAmount: number;

  @ApiProperty({ description: '优惠金额', required: false })
  @IsNumber()
  @IsOptional()
  discountAmount?: number;

  @ApiProperty({ description: '实付金额' })
  @IsNumber()
  @IsNotEmpty()
  actualAmount: number;

  @ApiProperty({ description: '收货人姓名' })
  @IsString()
  @IsNotEmpty()
  receiverName: string;

  @ApiProperty({ description: '收货人电话' })
  @IsString()
  @IsNotEmpty()
  receiverPhone: string;

  @ApiProperty({ description: '收货地址' })
  @IsString()
  @IsNotEmpty()
  receiverAddress: string;

  @ApiProperty({ description: '备注', required: false })
  @IsString()
  @IsOptional()
  remark?: string;

  @ApiProperty({ description: '优惠券ID', required: false })
  @IsInt()
  @IsOptional()
  couponId?: number;

  @ApiProperty({ description: '订单项', type: [OrderItemDto] })
  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => OrderItemDto)
  items: OrderItemDto[];
}
