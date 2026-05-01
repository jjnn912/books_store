import { IsEmail, IsNotEmpty, MinLength } from 'class-validator';

export class LoginDto {
  userId:number;
  username: string;
  password: string;
  email: string;
}
export class RegisterDto {
  userId:number;
  username: string;
  password: string;
  email: string;
}
export class ForgetDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;
}
export class SendEmailDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;
}

export class ResetPasswordDto {
  @IsEmail()
  @IsNotEmpty()
  email: string;

  @IsNotEmpty()
  @MinLength(6)
  code: number;

  @IsNotEmpty()
  @MinLength(6)
  newPassword: string;

  @IsNotEmpty()
  @MinLength(6)
  newAginPassword: string;
}