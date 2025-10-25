import { Body, Controller, Delete, Get, Param, ParseIntPipe, Post, Query, UsePipes } from '@nestjs/common';
import { BookingsService } from './bookings.service';
import { CreateBookingDto } from 'src/dto/createBooking.dto';
import { ValidationPipe } from 'src/pipe/validation.pipe';

@Controller('api/bookings')
export class BookingsController {
    constructor(private readonly bookingService: BookingsService) {}

    @UsePipes(ValidationPipe)
    @Post('reserve')
    async createBooking(@Body() dto: CreateBookingDto) {
        return this.bookingService.createBooking(dto);
    }

    @Delete('delete/:id')
    async deleteBookingById(@Param('id', ParseIntPipe) id: number) {
        return this.bookingService.deleteBookinById(id)
    }

    @Get('event/:id')
    async getEventBooking(@Param('id', ParseIntPipe) eventId: number) {
        return this.bookingService.getEventBookings(eventId)
    }

    @Get('top')
    async getTop(@Query('limit') limit: number){ 
        return this.bookingService.top(limit)
    }
}
