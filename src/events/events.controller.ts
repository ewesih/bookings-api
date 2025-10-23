import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, UsePipes } from '@nestjs/common';
import { EventsService } from './events.service';
import { CreateEventDto } from 'src/dto/createEvent.dto';
import { ValidationPipe } from 'src/pipe/validation.pipe';

@Controller('api/events')
export class EventsController {
    constructor(private readonly eventsService: EventsService) {}

    @Get(':id')
    async getEventById(@Param('id', ParseIntPipe) id: number) {
        return this.eventsService.getEventById(id)
    }
    
    @UsePipes(ValidationPipe)
    @Post('create')
    async createEvent(@Body() dto: CreateEventDto) {
        return this.eventsService.createEvent(dto);
    }

    @Delete('delete/:id')
    async deleteEvent(@Param('id', ParseIntPipe) id: number) {
        return this.eventsService.deleteEvent(id)
    }
}
