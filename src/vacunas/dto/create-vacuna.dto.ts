import { IsString } from "class-validator";

export class CreateVacunaDto {
    @IsString()
    nombre: string;
}
