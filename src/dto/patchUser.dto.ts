import { IsNotEmpty, IsString } from "class-validator";

export class PatchUserDto {
    @IsString()
    @IsNotEmpty()
    login: string;
   
    @IsString()
    @IsNotEmpty()
    password: string;
}