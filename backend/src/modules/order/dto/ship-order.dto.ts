import { IsString, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class ShipOrderDto {
  @ApiProperty({ description: '快递公司' })
  @IsString()
  @IsNotEmpty()
  expressCompany: string;

  @ApiProperty({ description: '快递单号' })
  @IsString()
  @IsNotEmpty()
  expressNo: string;
}
