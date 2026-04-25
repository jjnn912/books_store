import { Controller,Get,Post,Body,Param,Delete } from "@nestjs/common";
import { UserService } from "./user.service";
import { CreateUserDto } from "./create-user.dto";

@Controller('user')
export class UserController {
    constructor(private readonly userService: UserService) {}

    @Get()
    findAll() {
        return this.userService.findAll();
    }

    @Get(':id')
    findOne(@Param('id') id:string) {
        return this.userService.findOneById(+id);
    }

    @Post()
    create(@Body() dto:CreateUserDto) {
        return this.userService.create(dto.username, dto.password, dto.email);
    }

    @Delete(':id')
    remove(@Param('id') id:string) {
        return this.userService.remove(+id);
    }

    @Post('register')
    async register(@Body() body: { username: string; password: string; email: string }) {
        return this.userService.create(body.username, body.password,body.email);
    }
}