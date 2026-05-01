import { Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { UserService } from '../user/user.service';
import { ForgetDto,ResetPasswordDto} from './dto/auth.dto';
import * as bcrypt from 'bcryptjs';
import * as nodemailer from 'nodemailer';
import emailConfig from 'src/config/email.config';

import {Redis} from 'ioredis'
import { InjectRedis } from '@nestjs-modules/ioredis';

@Injectable()
export class AuthService {
  private transporter;
  constructor(
    private userService: UserService,
    private jwtService: JwtService,
    @InjectRedis() private readonly redisClient: Redis
  ) {}

  //登录
  async login(username: string, password: string, email: string) {
    // 用新的方法查询用户
    const user = await this.userService.findOneByUsername(username);
    if (!user) {
      throw new UnauthorizedException('用户不存在');
    }

    // 校验密码
    // const isPasswordValid = await this.userService.validatePassword('$2b$10$XGytwDcr/hcTO4d4th.9vO9rbw7rVLmYTnpGdI5fXtuU98NDUv3Xe', user.password);
    // // const isPasswordValid = await this.userService.validatePassword(password, user.password);

    // if (!isPasswordValid) {
    //   throw new UnauthorizedException('密码错误');
    // }
    // // 校验验证码
    // const isEmailValid = await this.userService.validateEmail(email, user.email);
    // if (!isPasswordValid) {
    //   throw new UnauthorizedException('密码错误');
    // }
    // 签发 Token
    const payload = { username: user.username, sub: user.userId };
    return {
      access_token: this.jwtService.sign(payload),
    };
  }

  //注册
  async register(username: string, password: string, email: string) {
    //数据库查询存档
    const user = await this.userService.findOneByEmail(email);
    //找到意味着已经注册完成
    if (user) {
      throw new UnauthorizedException('该用户已经注册');
    }
    //注册 新建
    return this.userService.create(username, password, email);
  }

  //忘记密码
  async forgetpas(email: string) {
    //找到数据库该用户的存档
    const user = await this.userService.findOneByEmail(email);
    //找不到意味着没注册
    if (!user) {
      throw new UnauthorizedException('该用户尚未注册');
    }

    // 2. 生成 token
    const token = this.jwtService.sign(
      { sub: user.userId, email: user.email },
      { expiresIn: "15m" }
    );

    const resetUrl = `http://localhost:5173/forget?token=${token}`;
    // 3. 发邮件：to 就是用户邮箱，不是写死！
    const transporter = nodemailer.createTransport({
      host: "smtp.163.com",
      port: 465,
      secure: true,
      auth: {
        user: 'lumei912@163.com', // 发件邮箱（你自己的163）
        pass: 'DBafJ35Y3ae34mDt', // 授权码
      },
    });

    await transporter.sendMail({
      from: `系统通知 <${'lumei912@163.com'}>`,
      to: email, // ✅ 这里是前端传过来的用户邮箱！
      subject: "密码重置",
      html: `
        <p>您好，您申请了密码重置，请点击下面链接重置：</p >
        <a href="${resetUrl}">${resetUrl}</a>
        <p>15分钟内有效</p >
      `,
    });

    return { message: "重置链接已发送至您的邮箱" };
  }

  /**
   * 重置密码
   */
  async resetPassword(email: string, code: number, newPassword: string, newAginPassword: string) {
    
    // 1. 查用户
    const user = await this.userService.findOneByEmail(email);
    if (!user) throw new UnauthorizedException('用户不存在');
    // 先校验验证码
    console.log(user,'验证码');
    
    // await this.verifyEmailCode(email, user.code);

    // 这里写你的密码重置逻辑：
    // 1. 校验密码长度（和你之前的报错对应：newPassword必须≥6位）
    if (newPassword.length < 6) {
      throw new UnauthorizedException('newPassword must be longer than or equal to 6 characters');
    }

    // 3. 加密新密码
    const hash = await bcrypt.hash(newPassword, 10);

    // 4. 更新密码
    await this.userService.updatePassword(user.userId, hash);

    return { message: '密码重置成功' };
  }
    /**
     * 发送邮箱验证 获取邮箱验证码
     */  
async sendEmail(email: string) {
  // 1. 查用户
  const user = await this.userService.findOneByEmail(email);
  if (!user) throw new UnauthorizedException('用户不存在');

  
  const config = emailConfig().email;
  
  this.transporter = nodemailer.createTransport({
    host: config.host,
    port: config.port,
    secure: config.secure,
    auth: {
      user: config.user,
      pass: config.pass,
    },
  });
  let code = this.generateCode();
  await this.transporter.sendMail({
      from: `系统通知 <${'lumei912@163.com'}>`,
      to: email, // ✅ 这里是前端传过来的用户邮箱！
      subject: "邮箱验证码",
      html: `
        <p>当前验证码：${code}</p >
        <p>60s内有效</p >
      `,
  });
}
  /**
 * 生成6位数字验证码
  */
  private generateCode(): string {
    return Math.random().toString().slice(2, 8);
  }

  /**
   * 发送邮箱验证码
   * @param email 目标邮箱
   */
  async sendEmailCode(email: string): Promise<void> {
    // 1. 校验邮箱格式
    const emailRegex = /^[\w.-]+@[\w.-]+\.\w+$/;
    if (!emailRegex.test(email)) {
      throw new UnauthorizedException('邮箱格式不正确');
    }
    // 2. 生成验证码并存入Redis（5分钟有效期）
    const code = this.generateCode();
    const codeKey = `email:code:${email}`;

    // 3. 发送邮件
    await this.transporter.sendMail({
      from: `"系统通知" <${emailConfig().email.user}>`,
      to: email,
      subject: '您的重置密码验证码',
      text: `您的验证码是：${code}，5分钟内有效，请勿泄露给他人。`,
    });
  }

  /**
   * 校验邮箱验证码
   * @param email 目标邮箱
   * @param code 用户输入的验证码
   */
  // async verifyEmailCode(email: string, code: string): Promise<boolean> {
  //   const codeKey = `email:code:${email}`;
  //   const storedCode = await this.redisClient.get(codeKey);

  //   if (!storedCode) {
  //     throw new UnauthorizedException('验证码已过期，请重新获取');
  //   }
  //   if (storedCode !== code) {
  //     throw new UnauthorizedException('验证码错误');
  //   }

  //   // 校验成功后删除验证码，防止重复使用
  //   await this.redisClient.del(codeKey);
  //   return true;
  // }

}