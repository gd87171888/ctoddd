import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Address } from './entities/address.entity';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(
    @InjectRepository(Address)
    private addressRepository: Repository<Address>,
  ) {}

  async create(
    userId: number,
    createAddressDto: CreateAddressDto,
  ): Promise<Address> {
    if (createAddressDto.isDefault) {
      await this.clearDefaultAddress(userId);
    }
    const address = this.addressRepository.create({
      userId,
      ...createAddressDto,
    });
    return this.addressRepository.save(address);
  }

  async findByUser(userId: number) {
    return this.addressRepository.find({
      where: { userId },
      order: { isDefault: 'DESC', createdAt: 'DESC' },
    });
  }

  async findOne(id: number, userId: number): Promise<Address> {
    const address = await this.addressRepository.findOne({
      where: { id, userId },
    });
    if (!address) {
      throw new NotFoundException('地址不存在');
    }
    return address;
  }

  async update(
    id: number,
    userId: number,
    updateAddressDto: UpdateAddressDto,
  ): Promise<Address> {
    await this.findOne(id, userId);
    if (updateAddressDto.isDefault) {
      await this.clearDefaultAddress(userId);
    }
    await this.addressRepository.update({ id, userId }, updateAddressDto);
    return this.findOne(id, userId);
  }

  async remove(id: number, userId: number): Promise<void> {
    const result = await this.addressRepository.delete({ id, userId });
    if (result.affected === 0) {
      throw new NotFoundException('地址不存在');
    }
  }

  async setDefault(id: number, userId: number): Promise<Address> {
    await this.findOne(id, userId);
    await this.clearDefaultAddress(userId);
    await this.addressRepository.update({ id, userId }, { isDefault: true });
    return this.findOne(id, userId);
  }

  private async clearDefaultAddress(userId: number): Promise<void> {
    await this.addressRepository.update({ userId }, { isDefault: false });
  }
}
