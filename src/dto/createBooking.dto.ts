import { IsNumber } from "class-validator";

export class CreateBookingDto {
    @IsNumber()
    eventId: number;

    @IsNumber()
    userId: number;
}