import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import * as bcrypt from 'bcrypt';
import { UserService } from '../user/user.service';
import { LoginDto } from './dto/login.dto';
import { RegisterDto } from './dto/register.dto';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async register(registerDto: RegisterDto) {
    const hashedPassword = await bcrypt.hash(registerDto.password, 10);
    const user = await this.userService.create({
      ...registerDto,
      password: hashedPassword,
    });

    const token = this.generateToken(user.id, user.role);
    return {
      user: this.sanitizeUser(user),
      token,
    };
  }

  async login(loginDto: LoginDto) {
    const user = await this.userService.findByPhone(loginDto.phone);
    if (!user) {
      throw new UnauthorizedException('手机号或密码错误');
    }

    const isPasswordValid = await bcrypt.compare(
      loginDto.password,
      user.password,
    );
    if (!isPasswordValid) {
      throw new UnauthorizedException('手机号或密码错误');
    }

    const token = this.generateToken(user.id, user.role);
    return {
      user: this.sanitizeUser(user),
      token,
    };
  }

  async loginByPhone(phone: string, code: string) {
    const user = await this.userService.findByPhone(phone);
    if (!user) {
      const newUser = await this.userService.create({ phone });
      const token = this.generateToken(newUser.id, newUser.role);
      return {
        user: this.sanitizeUser(newUser),
        token,
      };
    }

    const token = this.generateToken(user.id, user.role);
    return {
      user: this.sanitizeUser(user),
      token,
    };
  }

  private generateToken(userId: number, role: string): string {
    return this.jwtService.sign({ sub: userId, role });
  }

  private sanitizeUser(user: any) {
    const { password, ...result } = user;
    return result;
  }
}
