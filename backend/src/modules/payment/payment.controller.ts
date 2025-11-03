import { Controller, Post, Body, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiBearerAuth } from '@nestjs/swagger';
import { PaymentService } from './payment.service';
import { JwtAuthGuard } from '@/common/guards/jwt-auth.guard';
import { CurrentUser } from '@/common/decorators/current-user.decorator';

@ApiTags('支付')
@Controller('payment')
export class PaymentController {
  constructor(private readonly paymentService: PaymentService) {}

  @Post('wechat')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '微信支付' })
  wechatPay(
    @CurrentUser() user: any,
    @Body() body: { orderNo: string; amount: number },
  ) {
    return this.paymentService.wechatPay(body.orderNo, body.amount, user.userId);
  }

  @Post('alipay')
  @UseGuards(JwtAuthGuard)
  @ApiBearerAuth()
  @ApiOperation({ summary: '支付宝支付' })
  alipay(
    @CurrentUser() user: any,
    @Body() body: { orderNo: string; amount: number },
  ) {
    return this.paymentService.alipay(body.orderNo, body.amount, user.userId);
  }

  @Post('callback')
  @ApiOperation({ summary: '支付回调' })
  paymentCallback(@Body() body: any) {
    return this.paymentService.paymentCallback(body);
  }
}
