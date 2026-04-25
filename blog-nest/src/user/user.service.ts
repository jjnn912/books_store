import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from './user.entity';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,
  ) {}

  // 1. 根据用户名查询用户（登录用）
  async findOneByUsername(username: string): Promise<User | undefined> {
    return this.userRepository.findOne({ where: { username } });
  }

  // 2. 根据用户ID查询用户
  async findOneById(userId: number): Promise<User | undefined> {
    return this.userRepository.findOne({ where: { userId } });
  }

  // 3. 查询所有用户
  async findAll(): Promise<User[]> {
    return this.userRepository.find();
  }

  async create(username: string, password: string,email:string): Promise<User> {
    console.log("-----",'注册进入');
    
    // 密码加密
    const saltRounds = 10
    const hashedPassword = await bcrypt.hash(password, saltRounds);
    const user = await this.userRepository.save({
      username,
      password: hashedPassword,
      email
    });
    return user;
  }

  async validatePassword(plainPassword: string, hashedPassword: string): Promise<boolean> {
    // return bcrypt.compare(plainPassword, hashedPassword);
    return plainPassword === hashedPassword;
  }
  //校验验证码
  async validateEmail(plainEmail: string, hashedEmail: string): Promise<boolean> {
    // return bcrypt.compare(plainPassword, hashedPassword);
    return plainEmail === hashedEmail;
  }

  // 4. 新增用户（注册用，自动加密密码）
  // async create(username: string, password: string): Promise<User> {
  //   // 密码加密
  //   const hashedPassword = await bcrypt.hash(password, 10);
  //   const user = this.userRepository.create({
  //     username,
  //     password: hashedPassword,
  //   });
  //   return this.userRepository.save(user);
  // }

  // // 5. 校验密码（登录用）
  // async validatePassword(password: string, hashedPassword: string): Promise<boolean> {
  //   return bcrypt.compare(password, hashedPassword);
  // }

  // 6. 删除用户
  async remove(userId: number): Promise<void> {
    await this.userRepository.delete(userId);
  }
}