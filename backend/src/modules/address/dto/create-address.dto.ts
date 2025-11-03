import { IsString, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateAddressDto {
  @ApiProperty({ description: '收货人姓名' })
  @IsString()
  @IsNotEmpty()
  receiverName: string;

  @ApiProperty({ description: '收货人电话' })
  @IsString()
  @IsNotEmpty()
  receiverPhone: string;

  @ApiProperty({ description: '省份' })
  @IsString()
  @IsNotEmpty()
  province: string;

  @ApiProperty({ description: '城市' })
  @IsString()
  @IsNotEmpty()
  city: string;

  @ApiProperty({ description: '区/县' })
  @IsString()
  @IsNotEmpty()
  district: string;

  @ApiProperty({ description: '详细地址' })
  @IsString()
  @IsNotEmpty()
  detailAddress: string;

  @ApiProperty({ description: '是否默认地址', required: false })
  @IsBoolean()
  @IsOptional()
  isDefault?: boolean;
}
