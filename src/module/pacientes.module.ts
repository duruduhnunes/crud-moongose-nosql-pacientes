import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { PacienteController } from 'src/controller/paciente.controller';
import { Paciente, PacienteSchema } from 'src/pacientes/pacientes.schema';
import { PacientesService } from 'src/service/pacientes.service';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Paciente.name, schema: PacienteSchema },
    ]),
  ],
  providers: [PacientesService],
  controllers: [PacienteController],
})
export class PacientesModule {}
