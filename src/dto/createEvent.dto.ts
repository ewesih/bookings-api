import { IsNotEmpty, IsNumber, IsString } from "class-validator";

export class CreateEventDto {
    @IsString()
    @IsNotEmpty()
    name: string;

    @IsNotEmpty()
    @IsNumber()
    total_seats: number;
}