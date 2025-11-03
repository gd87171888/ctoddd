import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Delete,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { AddressService } from './address.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';

@ApiTags('地址')
@Controller('address')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class AddressController {
  constructor(private readonly addressService: AddressService) {}

  @Post()
  @ApiOperation({ summary: '创建地址' })
  create(@CurrentUser() user: any, @Body() createAddressDto: CreateAddressDto) {
    return this.addressService.create(user.userId, createAddressDto);
  }

  @Get()
  @ApiOperation({ summary: '获取地址列表' })
  findByUser(@CurrentUser() user: any) {
    return this.addressService.findByUser(user.userId);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取地址详情' })
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.addressService.findOne(+id, user.userId);
  }

  @Patch(':id')
  @ApiOperation({ summary: '更新地址' })
  update(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() updateAddressDto: UpdateAddressDto,
  ) {
    return this.addressService.update(+id, user.userId, updateAddressDto);
  }

  @Patch(':id/default')
  @ApiOperation({ summary: '设置为默认地址' })
  setDefault(@Param('id') id: string, @CurrentUser() user: any) {
    return this.addressService.setDefault(+id, user.userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除地址' })
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.addressService.remove(+id, user.userId);
  }
}
