import { Injectable, NotFoundException, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { LogInDto } from 'src/dto/logIn.dto';
import { PasswordService } from 'src/hash/hashpassword';
import { UserService } from 'src/user/user.service';

@Injectable()
export class AuthService {
    constructor(private readonly userService: UserService, private readonly passwordService: PasswordService, private readonly jwtService: JwtService) {}

    async validateUser(dto: LogInDto) {
        const user = await this.userService.getOne(dto.login);

        if(!user) {
            throw new NotFoundException('Пользователь не найден!')
        }

        const passwordIsMatch = await this.passwordService.comparePassword(dto.password, user.password);

        if(!passwordIsMatch) {
            throw new UnauthorizedException('Неправильный пароль!')
        }

        const {password, ...result} = user;

        return {
            access_token:  this.jwtService.sign(result)
        }
    }
}
