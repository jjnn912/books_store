import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';

@Injectable()
export class AuthService {
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
  ) {}

  async login(username: string, password: string) {
    
    // 用新的方法查询用户
    const user = await this.userService.findOneByUsername(username);
    if (!user) {
      throw new UnauthorizedException('用户不存在');
    }

    // 校验密码
    console.log(user.password,'+++++++++');
    const isPasswordValid = await this.userService.validatePassword(password, user.password);
    console.log(isPasswordValid,'-----------');
    if (!isPasswordValid) {
      throw new UnauthorizedException('密码错误');
    }
    // 签发 Token
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }
}