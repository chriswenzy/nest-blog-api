import { Controller, Get, Req, UseGuards } from '@nestjs/common';
import { User } from 'generated/prisma';
import { GetUser } from 'src/auth/decorator';
import { JwtGuard } from 'src/auth/guard';




@UseGuards(JwtGuard)
@Controller('users')
export class UserController {

    @Get('me')
    getAuthUser(@GetUser('') user: User) {
        return user
    }



}
