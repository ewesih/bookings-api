import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBookingDto } from 'src/dto/createBooking.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class BookingsService {
    constructor(private readonly prismaService: PrismaService) {}

    async createBooking(dto: CreateBookingDto) {
        const event = await this.prismaService.events.findUnique({
            where: {id: dto.eventId}
        })

        if(!event) {
            throw new NotFoundException('Событие не найдено')
        }

        const user = await this.prismaService.user.findUnique({
            where: {id: dto.userId}
        })

        if(!user) {
            throw new NotFoundException('Пользователь не найден')
        }

        const bookingSeats = await this.prismaService.bookings.count({
            where: {event_id: dto.eventId}
        })

        if(bookingSeats >= event.total_seats) {
            throw new ConflictException('Свободных мест нет!')
        }

        const existingBooking = await this.prismaService.bookings.findFirst({
            where: {event_id: dto.eventId, user_id: dto.userId}
        })

        if(existingBooking) {
            throw new ConflictException('Вы уже забронировали место на это событие!')
        }

        return await this.prismaService.bookings.create({
            data: {
                event_id: dto.eventId,
                user_id: dto.userId
            }
        })
    }

    async deleteBookinById(id: number) {
        const booking = await this.prismaService.bookings.findUnique({
            where: {id: id}
        })

        if(!booking) {
            throw new NotFoundException('Бронирование не найдено!')
        }

        return await this.prismaService.bookings.delete({
            where: {id: id}
        })
    }

    async getEventBookings(eventId: number) {
        const event = await this.prismaService.events.findUnique({
            where: {id: eventId}
        })

        if(!event) {
            throw new NotFoundException('Событие не найдено');
        }

        return await this.prismaService.bookings.findMany({
            where: {event_id: eventId},
        })
    }

    async top(limit: number){
        const users = await this.prismaService.user.findMany({
            where: {
                bookings: {
                some: {},
            },
        },
        select: {
            id: true,
            email: true,
            login: true,
                _count: {
        select: {
            bookings: true,
        },
      },
    },
        orderBy: {
            bookings: {
            _count: 'desc',
        },
    },
    });
       return users;
    }
}
