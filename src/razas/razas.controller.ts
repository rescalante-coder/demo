import { Controller, Get, Post, Body, Patch, Param, Delete, UseGuards } from '@nestjs/common';
import { RazasService } from './razas.service';
import { CreateRazaDto } from './dto/create-raza.dto';
import { UpdateRazaDto } from './dto/update-raza.dto';
import { AuthGuard } from 'src/auth/auth.guard';
import { Role } from 'src/auth/enums/rol.enum';
import { Auth } from 'src/auth/decorator/auth.decorator';
import { RolesGuard } from 'src/auth/roles.guard';
import { ApiBearerAuth } from '@nestjs/swagger';

//@UseGuards(AuthGuard) // Aquí puedes agregar tus guards de autenticación y autorización
@Auth(Role.ADMIN) // Solo los usuarios con rol ADMIN pueden acceder a este controlador
@UseGuards(AuthGuard, RolesGuard)
@ApiBearerAuth() // Agrega esta línea para indicar que este controlador requiere autenticación con token
@Controller('razas')
export class RazasController {
  constructor(private readonly razasService: RazasService) {}

  @Post()
  create(@Body() createRazaDto: CreateRazaDto) {
    return this.razasService.create(createRazaDto);
  }

  @Get()
  findAll() {
    return this.razasService.findAll();
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return this.razasService.findOne(+id);
  }

  @Patch(':id')
  update(@Param('id') id: string, @Body() updateRazaDto: UpdateRazaDto) {
    return this.razasService.update(+id, updateRazaDto);
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return this.razasService.remove(+id);
  }
}
