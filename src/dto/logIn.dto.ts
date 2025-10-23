import { IsString } from "class-validator";

export class LogInDto {
    @IsString()
    login: string;
    
    @IsString()
    password: string;
}