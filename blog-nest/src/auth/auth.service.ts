import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  //登录
  async login(username: string, password: string, email: string) {
    console.log("+++++++",'denglu进入');
    // 用新的方法查询用户
    const user = await this.userService.findOneByUsername(username);
    if (!user) {
      throw new UnauthorizedException('用户不存在');
    }

    // 校验密码
    const isPasswordValid = await this.userService.validatePassword(password, user.password);
    if (!isPasswordValid) {
      throw new UnauthorizedException('密码错误');
    }
    // 校验验证码
    const isEmailValid = await this.userService.validateEmail(email, user.email);
    if (!isPasswordValid) {
      throw new UnauthorizedException('密码错误');
    }
    // 签发 Token
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  //注册
  async register(username: string, password: string, email: string) {
    console.log("+++++++",'注册进入');
    return this.userService.create(username, password, email);
  }
}