import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { UserModule } from 'src/user/user.module';
import { PasswordService } from 'src/hash/hashpassword';
import { JwtModule } from '@nestjs/jwt';
import { UserService } from 'src/user/user.service';
import { PrismaService } from 'src/prisma.service';
import { PassportModule } from '@nestjs/passport';
import { LocalStrategy } from './strategy/local.strategy';
import { JwtStrategy } from './strategy/jwt.strategy';

@Module({
  imports: [PassportModule,JwtModule.register({
    secret: '8f4d7a2e1c9b6a3f0e5d8c7b2a9f4e1d3c6b8a0e7f2d5c9b8a3e1f6d4c7a9b2e0f5d8c3b6a9e1f4',
    signOptions: { expiresIn: '24h'},
  })
    ,UserModule],
  providers: [AuthService, PasswordService, UserService, PrismaService, LocalStrategy, JwtStrategy],
  controllers: [AuthController]
})
export class AuthModule {}
