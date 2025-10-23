import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { User } from 'generated/prisma';
import { NotFoundError } from 'rxjs';
import { CreateUserDto } from 'src/dto/createUser.dto';
import { PatchUserDto } from 'src/dto/patchUser.dto';
import { PasswordService } from 'src/hash/hashpassword';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class UserService {
    constructor(private readonly prismaService: PrismaService, private readonly passwordService: PasswordService) {}

    async createUser(dto: CreateUserDto) {
        const hashpassword = await this.passwordService.hashpassword(dto.password)
        
        return await this.prismaService.user.create({
                data: {
                    email: dto.email,
                    login: dto.login,
                    password: hashpassword
                }
            })
        
    }

    async getUserById(id: number) {
        const user = await this.prismaService.user.findUnique({
            where: {id: id}
        })
        
        if(!user) {
            throw new NotFoundException('Пользователь не найден!')
        }

        return user;
    }

    async patchUser(dto: PatchUserDto) {
        const user = await this.prismaService.user.findUnique({
            where: {login: dto.login}
        })

        if(!user) {
            throw new NotFoundException('Пользователь не найден!')
        }

        const hashedPassword = await this.passwordService.hashpassword(dto.password);

        return await this.prismaService.user.update({
            where: {login: dto.login},
            data: {
                password: hashedPassword,
            }
        })
    }

    async deleteUser(login: string) {
        const user = await this.prismaService.user.findFirst({
            where: {login: login}
        })

        if(!user) {
            throw new NotFoundException('Пользователь не найден!')
        }

        return await this.prismaService.user.delete({
            where: {id: user.id}
        })
    }

    async getOne(login: string): Promise<User | undefined> {
        return await this.prismaService.user.findUnique({
            where: {
                login: login
            }
        })
    }
}
