import { Injectable, NotFoundException } from '@nestjs/common';
import { UsersService } from 'src/users/users.service';
import { RegisterDto } from './dto/register.dto';
import bcryptjs from 'node_modules/bcryptjs';
import { CreateUserDto } from 'src/users/dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { JwtService } from '@nestjs/jwt';
import { Role } from './enums/rol.enum';

@Injectable()
export class AuthService {
    constructor(
        private readonly usersService: UsersService,
        private readonly jwtService: JwtService
    ) {}

    async register({name, email, password}: RegisterDto) {
        const user = await this.usersService.findOneByEmail(email);
        if (user) {
            throw new Error('Usuario ya existe');
        }

        const hashPassword = await bcryptjs.hash(password, 10);

        const roleValue = (typeof arguments[0].rol === 'string' && arguments[0].rol) ? arguments[0].rol : Role.USER;

        const userCreated : CreateUserDto = { name, email, password: hashPassword, rol: roleValue };

        await this.usersService.create(
            userCreated
        );
          
        return { name, email};
    }

    async login({email, password}: LoginDto) {
        const user = await this.usersService.findOneByEmail(email);
        if (!user) {
            throw new Error('Usuario no encontrado');
        }
        const isPasswordValid = await bcryptjs.compare(password, user.password);
        if (!isPasswordValid) {
            throw new NotFoundException('Contraseña incorrecta');
        }
        
        const payload = { email: user.email, rol: user.rol };

        const token = this.jwtService.sign(payload);

        return { name: user.name, email: user.email, token, rol: user.rol };
    }       
}