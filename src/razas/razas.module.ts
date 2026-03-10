import { Module } from '@nestjs/common';
import { RazasService } from './razas.service';
import { RazasController } from './razas.controller';
import { Raza } from './entities/raza.entity';
import { TypeOrmModule } from '@nestjs/typeorm';

@Module({
  controllers: [RazasController],
  providers: [RazasService],
  imports: [TypeOrmModule.forFeature([Raza])],
  exports: [TypeOrmModule, RazasService],
})
export class RazasModule {}
