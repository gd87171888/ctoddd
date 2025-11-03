import { Injectable } from '@nestjs/common';

@Injectable()
export class PaymentService {
  async wechatPay(orderNo: string, amount: number, userId: number) {
    return {
      message: '微信支付接口待接入',
      orderNo,
      amount,
      userId,
    };
  }

  async alipay(orderNo: string, amount: number, userId: number) {
    return {
      message: '支付宝支付接口待接入',
      orderNo,
      amount,
      userId,
    };
  }

  async paymentCallback(paymentData: any) {
    return {
      message: '支付回调处理',
      data: paymentData,
    };
  }
}
