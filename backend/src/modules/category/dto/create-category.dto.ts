import { IsString, IsNotEmpty, IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateCategoryDto {
  @ApiProperty({ description: '分类名称' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: '分类描述', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: '分类图片', required: false })
  @IsString()
  @IsOptional()
  image?: string;

  @ApiProperty({ description: '学校ID' })
  @IsInt()
  @IsNotEmpty()
  schoolId: number;

  @ApiProperty({ description: '排序', required: false })
  @IsInt()
  @IsOptional()
  sortOrder?: number;
}
