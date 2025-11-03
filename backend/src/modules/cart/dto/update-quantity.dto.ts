import { IsInt, IsNotEmpty } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class UpdateQuantityDto {
  @ApiProperty({ description: '数量' })
  @IsInt()
  @IsNotEmpty()
  quantity: number;
}
