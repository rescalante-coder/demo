import { Injectable } from '@nestjs/common';
import { CreateRazaDto } from './dto/create-raza.dto';
import { UpdateRazaDto } from './dto/update-raza.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Raza } from './entities/raza.entity';
import { Repository } from 'typeorm';

@Injectable()
export class RazasService {
  constructor(@InjectRepository(Raza) private razaRepository: Repository<Raza>) {}

  async findByName(nombre: string) {
    const raza = await this.razaRepository.findOne({ where: { nombre } });
    if (!raza) {
      throw new Error(`Raza con nombre ${nombre} no encontrada`);
    }
    return raza;
  }

  async create(createRazaDto: CreateRazaDto) {
    const raza = this.razaRepository.create(createRazaDto);
    return this.razaRepository.save(raza);
  }

  async findAll() {
    return await this.razaRepository.find();
  }

  async findOne(id: number) {
    const raza =await this.razaRepository.findOne({ where: { id } });
    if (!raza) {
      throw new Error('Raza not found');
    }
    return raza; 
  }

  async update(id: number, updateRazaDto: UpdateRazaDto) {
    await this.razaRepository.update(id, updateRazaDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return await this.razaRepository.delete(id);
  }
}
