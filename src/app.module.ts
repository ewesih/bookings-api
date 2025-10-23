import { Module } from '@nestjs/common';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { BookingsController } from './bookings/bookings.controller';
import { UserController } from './user/user.controller';
import { EventsController } from './events/events.controller';
import { BookingsModule } from './bookings/bookings.module';
import { UserModule } from './user/user.module';
import { EventsModule } from './events/events.module';
import { JwtModule, JwtService } from '@nestjs/jwt';
import { BookingsService } from './bookings/bookings.service';
import { UserService } from './user/user.service';
import { EventsService } from './events/events.service';
import { PrismaService } from './prisma.service';
import { PasswordService } from './hash/hashpassword';
import { AuthModule } from './auth/auth.module';



@Module({
  imports: [ConfigModule.forRoot({
      isGlobal: true,
    }), BookingsModule, UserModule, EventsModule, JwtModule, AuthModule],
  providers: [JwtService, BookingsService, UserService, EventsService, PrismaService, PasswordService],
  controllers: [BookingsController, UserController, EventsController],
})
export class AppModule {}
