import { IsEmail, IsString, IsEnum } from "class-validator";
import { Role } from "../enums/rol.enum";

export class RegisterDto {
    @IsString()
    name: string;
    @IsEmail()
    email: string;
    @IsString()
    password: string;
    @IsEnum(Role)
    rol: Role;
}