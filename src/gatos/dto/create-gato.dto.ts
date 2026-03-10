import { IsArray, IsNumber, IsOptional, IsString } from "class-validator";


export class CreateGatoDto {
    @IsString()
    nombre: string;
    @IsString()
    raza: string;
    @IsNumber()
    edad: number;
    @IsString()
    color: string;

    @IsArray()
    @IsString({ each: true})
    @IsOptional()
    vacunas?: string[];
}
