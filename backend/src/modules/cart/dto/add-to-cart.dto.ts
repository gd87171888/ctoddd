import { IsInt, IsNotEmpty, IsString, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class AddToCartDto {
  @ApiProperty({ description: '商品ID' })
  @IsInt()
  @IsNotEmpty()
  productId: number;

  @ApiProperty({ description: '数量' })
  @IsInt()
  @IsNotEmpty()
  quantity: number;

  @ApiProperty({ description: '尺码', required: false })
  @IsString()
  @IsOptional()
  size?: string;
}
