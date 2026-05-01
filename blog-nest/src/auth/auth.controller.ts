import { Body, Controller, Post } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto,RegisterDto,ForgetDto,ResetPasswordDto,SendEmailDto} from './dto/auth.dto';
import { Public } from '../common/decorators/public.decorator';

@Controller('auth')
export class AuthController {
  constructor(private authService: AuthService) {}

  @Post('login')
  @Public()  //放行入口
  async login(@Body() loginDto: LoginDto) {
    console.log("登录入口");
    
    const loginFunc = await this.authService.login(loginDto.username, loginDto.password, loginDto.email);
    return loginFunc;
  }

  //注册
  @Post('register')
  @Public()  //放行入口
  async register(@Body() registerDto: RegisterDto) {
    const registerFunc = await this.authService.register(registerDto.username, registerDto.password, registerDto.email);
    return registerFunc;
  }

  //忘记密码
  @Post('forgetpas')
  @Public()  //放行入口
  async forgetpas(@Body() forgetDto: ForgetDto) {
    const forgetFunc = await this.authService.forgetpas(forgetDto.email);
    return forgetFunc;
  }

  //重置密码
  @Post('resetpas')
  @Public()  //放行入口
  async resetpas(@Body() resetPasswordDto: ResetPasswordDto) {
    const resetFunc = await this.authService.resetPassword(resetPasswordDto.email,resetPasswordDto.code,resetPasswordDto.newPassword,resetPasswordDto.newAginPassword);
    return resetFunc;
  }

  //发送验证码
  @Post('sendemailcode')
  @Public()  //放行入口
  async sendemailcode(@Body() sendEmailDto: SendEmailDto) {
    const resetFunc = await this.authService.sendEmail(sendEmailDto.email);
    return resetFunc;
  }
}