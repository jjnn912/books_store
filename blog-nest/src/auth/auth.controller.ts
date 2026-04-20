import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';
import { Public } from '../common/decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @Public()  //放行入口
  async login(@Body() loginDto: LoginDto) {
    const loginFunc = await this.authService.login(loginDto.username, loginDto.password);
    return loginFunc;
  }
}