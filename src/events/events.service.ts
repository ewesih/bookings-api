import { ConflictException, Injectable, NotFoundException } from '@nestjs/common';
import { NotFoundError } from 'rxjs';
import { CreateEventDto } from 'src/dto/createEvent.dto';
import { PrismaService } from 'src/prisma.service';

@Injectable()
export class EventsService {
    constructor(private readonly prismaService: PrismaService) {}

    async createEvent(dto: CreateEventDto) {
        return await this.prismaService.events.create({
            data: {
                name: dto.name,
                total_seats: dto.total_seats,
            }
        })
    }

    async getEventById(id: number) {
        const event = await this.prismaService.events.findUnique({
            where: {id: id}
        })

        if(!event) {
            throw new NotFoundException('Событие не найдено')
        }

        return event;
    }

    async deleteEvent(id: number) {
        const activeBookings = await this.prismaService.bookings.count({
            where: {
                event_id: id,
            }
        })

        if(activeBookings > 0) {
            throw new ConflictException('Нельзя удалить событие с активными бронированиями');
        }

        return await this.prismaService.events.delete({
            where: {id: id}
        })
    }
}
