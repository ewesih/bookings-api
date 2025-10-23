import { Body, Controller, Delete, Get, Param, ParseIntPipe, Patch, Post, UsePipes } from '@nestjs/common';
import { UserService } from './user.service';
import { CreateUserDto } from 'src/dto/createUser.dto';
import { PatchUserDto } from 'src/dto/patchUser.dto';
import { ValidationPipe } from 'src/pipe/validation.pipe';

@Controller('api/user')
export class UserController {
    constructor(private readonly userService: UserService) {} 

    @Get(':id')
    async getUserById(@Param('id', ParseIntPipe) id: number) {
        return this.userService.getUserById(id)
    }

    @Post('create')
    @UsePipes(ValidationPipe)
    async createUser(@Body() dto: CreateUserDto) {
        return this.userService.createUser(dto)
    }

    @UsePipes(ValidationPipe)
    @Patch('update')
    async patchUser(@Body() dto: PatchUserDto) {
        return this.userService.patchUser(dto)
    }

    @Delete('delete')
    async deleteUser(login: string) {
        return this.userService.deleteUser(login);
    }

}
