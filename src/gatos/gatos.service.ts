import { Injectable } from '@nestjs/common';
import { CreateGatoDto } from './dto/create-gato.dto';
import { UpdateGatoDto } from './dto/update-gato.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Gato } from './entities/gato.entity';
import { Repository } from 'typeorm';
import { RazasService } from 'src/razas/razas.service';
import { VacunasService } from 'src/vacunas/vacunas.service';
import { Vacuna } from 'src/vacunas/entities/vacuna.entity';

@Injectable()
export class GatosService {
  constructor(@InjectRepository(Gato) private gatoRepository: Repository<Gato>,
              private readonly razasService: RazasService,
              private readonly vacunasService: VacunasService
            ) {}

  async create(createGatoDto: CreateGatoDto) {
    const raza = await this.razasService.findByName(createGatoDto.raza);
    let vacunas: Vacuna[] = [];
    if (createGatoDto.vacunas) {
      vacunas = await Promise.all(createGatoDto.vacunas.map(nombre => this.vacunasService.findOneByName(nombre)));
    }
    const gato = this.gatoRepository.create({
      nombre: createGatoDto.nombre,
      edad: createGatoDto.edad,
      color: createGatoDto.color,
      raza,
      vacunas: vacunas
    });
    return await this.gatoRepository.save(gato);
  }

  async findAll() {
    return await this.gatoRepository.find();
  }

  async findOne(id: number) {
    const gato = await this.gatoRepository.findOne({ where: { id } });
    if (!gato) {
      throw new Error(`Gato with id ${id} not found`);
    } 
    return gato;
  }

/*
  async update(id: number, updateGatoDto: UpdateGatoDto) {
    const gato = await this.gatoRepository.preload({ id, ...updateGatoDto });
    if (!gato) {
      throw new Error(`Gato with id ${id} not found`);
    }
    return await this.gatoRepository.save(gato);
  }
*/

async remove(id: number) {
    const gato = await this.gatoRepository.findOne({ where: { id } });
    if (!gato) {
      throw new Error(`Gato with id ${id} not found`);
    }
    return await this.gatoRepository.remove(gato);
  }
}
