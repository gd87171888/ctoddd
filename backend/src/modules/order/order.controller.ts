import {
  Controller,
  Get,
  Post,
  Body,
  Patch,
  Param,
  Query,
  UseGuards,
} from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth, ApiQuery } from '@nestjs/swagger';
import { OrderService } from './order.service';
import { CreateOrderDto } from './dto/create-order.dto';
import { ShipOrderDto } from './dto/ship-order.dto';
import { OrderStatus } from './entities/order.entity';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';

@ApiTags('订单')
@Controller('order')
@UseGuards(JwtAuthGuard)
@ApiBearerAuth()
export class OrderController {
  constructor(private readonly orderService: OrderService) {}

  @Post()
  @ApiOperation({ summary: '创建订单' })
  create(@CurrentUser() user: any, @Body() createOrderDto: CreateOrderDto) {
    return this.orderService.create(user.userId, createOrderDto);
  }

  @Get()
  @ApiOperation({ summary: '获取订单列表' })
  @ApiQuery({ name: 'status', required: false, enum: OrderStatus })
  findByUser(@CurrentUser() user: any, @Query('status') status?: OrderStatus) {
    return this.orderService.findByUser(user.userId, status);
  }

  @Get('all')
  @ApiOperation({ summary: '获取所有订单（管理员）' })
  @ApiQuery({ name: 'page', required: false })
  @ApiQuery({ name: 'limit', required: false })
  @ApiQuery({ name: 'status', required: false, enum: OrderStatus })
  findAll(
    @Query('page') page?: number,
    @Query('limit') limit?: number,
    @Query('status') status?: OrderStatus,
  ) {
    return this.orderService.findAll(undefined, status, page, limit);
  }

  @Get(':id')
  @ApiOperation({ summary: '获取订单详情' })
  findOne(@Param('id') id: string, @CurrentUser() user: any) {
    return this.orderService.findOne(+id, user.userId);
  }

  @Patch(':id/pay')
  @ApiOperation({ summary: '支付订单' })
  pay(@Param('id') id: string) {
    return this.orderService.updateStatus(+id, OrderStatus.PENDING_SHIPMENT);
  }

  @Patch(':id/ship')
  @ApiOperation({ summary: '发货' })
  ship(@Param('id') id: string, @Body() shipOrderDto: ShipOrderDto) {
    return this.orderService.shipOrder(
      +id,
      shipOrderDto.expressCompany,
      shipOrderDto.expressNo,
    );
  }

  @Patch(':id/complete')
  @ApiOperation({ summary: '确认收货' })
  complete(@Param('id') id: string) {
    return this.orderService.updateStatus(+id, OrderStatus.COMPLETED);
  }

  @Patch(':id/cancel')
  @ApiOperation({ summary: '取消订单' })
  cancel(@Param('id') id: string, @CurrentUser() user: any) {
    return this.orderService.cancel(+id, user.userId);
  }
}
