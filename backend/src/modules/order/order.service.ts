import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order, OrderStatus } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { CreateOrderDto } from './dto/create-order.dto';
import * as dayjs from 'dayjs';

@Injectable()
export class OrderService {
  constructor(
    @InjectRepository(Order)
    private orderRepository: Repository<Order>,
    @InjectRepository(OrderItem)
    private orderItemRepository: Repository<OrderItem>,
  ) {}

  async create(userId: number, createOrderDto: CreateOrderDto): Promise<Order> {
    const orderNo = this.generateOrderNo();

    const order = this.orderRepository.create({
      userId,
      orderNo,
      totalAmount: createOrderDto.totalAmount,
      discountAmount: createOrderDto.discountAmount || 0,
      actualAmount: createOrderDto.actualAmount,
      receiverName: createOrderDto.receiverName,
      receiverPhone: createOrderDto.receiverPhone,
      receiverAddress: createOrderDto.receiverAddress,
      remark: createOrderDto.remark,
      couponId: createOrderDto.couponId,
    });

    const savedOrder = await this.orderRepository.save(order);

    const orderItems = createOrderDto.items.map((item) =>
      this.orderItemRepository.create({
        orderId: savedOrder.id,
        productId: item.productId,
        productName: item.productName,
        productImage: item.productImage,
        price: item.price,
        quantity: item.quantity,
        size: item.size,
        subtotal: item.subtotal,
      }),
    );

    await this.orderItemRepository.save(orderItems);

    return this.findOne(savedOrder.id, userId);
  }

  async findAll(
    userId?: number,
    status?: OrderStatus,
    page = 1,
    limit = 10,
  ) {
    const where: any = {};
    if (userId) {
      where.userId = userId;
    }
    if (status) {
      where.status = status;
    }

    const [orders, total] = await this.orderRepository.findAndCount({
      where,
      relations: ['items', 'user'],
      skip: (page - 1) * limit,
      take: limit,
      order: { createdAt: 'DESC' },
    });

    return {
      data: orders,
      total,
      page,
      limit,
    };
  }

  async findByUser(userId: number, status?: OrderStatus) {
    const where: any = { userId };
    if (status) {
      where.status = status;
    }

    return this.orderRepository.find({
      where,
      relations: ['items'],
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: number, userId?: number): Promise<Order> {
    const where: any = { id };
    if (userId) {
      where.userId = userId;
    }

    const order = await this.orderRepository.findOne({
      where,
      relations: ['items', 'user'],
    });

    if (!order) {
      throw new NotFoundException('订单不存在');
    }
    return order;
  }

  async updateStatus(id: number, status: OrderStatus): Promise<Order> {
    const order = await this.findOne(id);

    if (status === OrderStatus.COMPLETED && order.status !== OrderStatus.SHIPPED) {
      throw new BadRequestException('只有已发货的订单才能确认收货');
    }

    order.status = status;
    if (status === OrderStatus.PENDING_SHIPMENT) {
      order.paymentTime = new Date();
    }

    await this.orderRepository.save(order);
    return this.findOne(id);
  }

  async shipOrder(id: number, expressCompany: string, expressNo: string): Promise<Order> {
    const order = await this.findOne(id);

    if (order.status !== OrderStatus.PENDING_SHIPMENT) {
      throw new BadRequestException('只有待发货的订单才能发货');
    }

    order.status = OrderStatus.SHIPPED;
    order.expressCompany = expressCompany;
    order.expressNo = expressNo;

    await this.orderRepository.save(order);
    return this.findOne(id);
  }

  async cancel(id: number, userId: number): Promise<Order> {
    const order = await this.findOne(id, userId);

    if (order.status !== OrderStatus.PENDING_PAYMENT) {
      throw new BadRequestException('只有待支付的订单才能取消');
    }

    order.status = OrderStatus.CANCELLED;
    await this.orderRepository.save(order);
    return this.findOne(id);
  }

  private generateOrderNo(): string {
    return `${dayjs().format('YYYYMMDDHHmmss')}${Math.floor(Math.random() * 10000).toString().padStart(4, '0')}`;
  }
}
