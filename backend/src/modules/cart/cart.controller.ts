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
import { CartService } from './cart.service';
import { AddToCartDto } from './dto/add-to-cart.dto';
import { UpdateQuantityDto } from './dto/update-quantity.dto';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';

@ApiTags('购物车')
@Controller('cart')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class CartController {
  constructor(private readonly cartService: CartService) {}

  @Post()
  @ApiOperation({ summary: '添加到购物车' })
  addToCart(@CurrentUser() user: any, @Body() addToCartDto: AddToCartDto) {
    return this.cartService.addToCart(user.userId, addToCartDto);
  }

  @Get()
  @ApiOperation({ summary: '获取购物车列表' })
  findByUser(@CurrentUser() user: any) {
    return this.cartService.findByUser(user.userId);
  }

  @Patch(':id/quantity')
  @ApiOperation({ summary: '更新商品数量' })
  updateQuantity(
    @Param('id') id: string,
    @CurrentUser() user: any,
    @Body() updateQuantityDto: UpdateQuantityDto,
  ) {
    return this.cartService.updateQuantity(
      +id,
      user.userId,
      updateQuantityDto.quantity,
    );
  }

  @Patch(':id/toggle')
  @ApiOperation({ summary: '切换选中状态' })
  toggleSelect(@Param('id') id: string, @CurrentUser() user: any) {
    return this.cartService.toggleSelect(+id, user.userId);
  }

  @Delete(':id')
  @ApiOperation({ summary: '删除购物车项' })
  remove(@Param('id') id: string, @CurrentUser() user: any) {
    return this.cartService.remove(+id, user.userId);
  }

  @Delete()
  @ApiOperation({ summary: '清空选中的购物车项' })
  clearSelected(@CurrentUser() user: any) {
    return this.cartService.clearSelected(user.userId);
  }
}
