import { IsNumber } from "class-validator";

export class CreateReserveDto {

    @IsNumber()
    userId: number;
}