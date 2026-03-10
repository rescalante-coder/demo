import { Injectable } from '@nestjs/common';
import { CreateVacunaDto } from './dto/create-vacuna.dto';
import { UpdateVacunaDto } from './dto/update-vacuna.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Vacuna } from './entities/vacuna.entity';
import { Repository } from 'typeorm';

@Injectable()
export class VacunasService {
  constructor(
    @InjectRepository(Vacuna) private vacunaRepository: Repository<Vacuna>
  ) {}

  async create(createVacunaDto: CreateVacunaDto) {
    const vacuna = this.vacunaRepository.create(createVacunaDto);
    return this.vacunaRepository.save(vacuna);
  }

  async findAll() {
    return await this.vacunaRepository.find();
  }

  async findOne(id: number) {
    return await this.vacunaRepository.findOne({ where: { id } });
  }

  async update(id: number, updateVacunaDto: UpdateVacunaDto) {
    await this.vacunaRepository.update(id, updateVacunaDto);
    return this.findOne(id);
  }

  async remove(id: number) {
    return await this.vacunaRepository.delete(id);
  }

  async findOneByName(nombre: string) {
    const vacuna = await this.vacunaRepository.findOneBy({ nombre  });
    if (!vacuna) {
      throw new Error(`Vacuna con nombre "${nombre}" no encontrada`);
    }
    return vacuna;
  }
}
