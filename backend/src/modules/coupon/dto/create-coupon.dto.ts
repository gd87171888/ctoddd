import {
  IsString,
  IsNotEmpty,
  IsNumber,
  IsInt,
  IsEnum,
  IsDate,
  IsOptional,
} from 'class-validator';
import { Type } from 'class-transformer';
import { ApiProperty } from '@nestjs/swagger';
import { CouponType } from '../entities/coupon.entity';

export class CreateCouponDto {
  @ApiProperty({ description: '优惠券名称' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: '优惠券描述', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: '优惠券类型', enum: CouponType })
  @IsEnum(CouponType)
  @IsNotEmpty()
  type: CouponType;

  @ApiProperty({ description: '优惠金额/折扣' })
  @IsNumber()
  @IsNotEmpty()
  value: number;

  @ApiProperty({ description: '最低消费金额' })
  @IsNumber()
  @IsNotEmpty()
  minAmount: number;

  @ApiProperty({ description: '总发放数量' })
  @IsInt()
  @IsNotEmpty()
  totalQuantity: number;

  @ApiProperty({ description: '开始时间' })
  @Type(() => Date)
  @IsDate()
  @IsNotEmpty()
  startTime: Date;

  @ApiProperty({ description: '结束时间' })
  @Type(() => Date)
  @IsDate()
  @IsNotEmpty()
  endTime: Date;
}
