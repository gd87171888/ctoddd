import { IsString, IsNotEmpty, IsOptional, IsInt } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSchoolDto {
  @ApiProperty({ description: '学校名称' })
  @IsString()
  @IsNotEmpty()
  name: string;

  @ApiProperty({ description: '学校Logo', required: false })
  @IsString()
  @IsOptional()
  logo?: string;

  @ApiProperty({ description: '学校简介', required: false })
  @IsString()
  @IsOptional()
  description?: string;

  @ApiProperty({ description: '学校地址', required: false })
  @IsString()
  @IsOptional()
  address?: string;

  @ApiProperty({ description: '联系电话', required: false })
  @IsString()
  @IsOptional()
  contactPhone?: string;

  @ApiProperty({ description: '排序', required: false })
  @IsInt()
  @IsOptional()
  sortOrder?: number;
}
