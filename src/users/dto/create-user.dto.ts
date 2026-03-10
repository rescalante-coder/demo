import { IsEmail, IsEnum, IsNotEmpty, IsString } from "class-validator";
import { Role } from "src/auth/enums/rol.enum";

export class CreateUserDto {
    @IsString()
    name: string;
    
    @IsEmail()
    email: string;
        
    @IsNotEmpty()
    password: string;
    
    @IsEnum(Role)
    rol!: Role;
}

