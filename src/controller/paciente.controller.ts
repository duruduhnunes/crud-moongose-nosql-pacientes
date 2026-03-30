import {
  Body,
  Controller,
  Get,
  Post,
  Param,
  Delete,
  Put,
} from '@nestjs/common';
import { Paciente } from 'src/pacientes/pacientes.schema';
import { PacientesService } from 'src/service/pacientes.service';

@Controller('pacientes')
export class PacienteController {
  constructor(private readonly pacientesService: PacientesService) {}

  @Post()
  async createPaciente(@Body() paciente: Paciente): Promise<Paciente> {
    return this.pacientesService.createPaciente(paciente);
  }

  @Get()
  async getAllpacientes(): Promise<Paciente[]> {
    return this.pacientesService.getAllPacientes();
  }
  @Get(':cpf')
  async getPacienteByCpf(@Param('cpf') cpf: string): Promise<Paciente> {
    return this.pacientesService.getPacienteByCpf(cpf);
  }

  @Put(':id')
  async updatePacienteById(
    @Param('id') id: string,
    @Body() body: any,
  ): Promise<Paciente> {
    return this.pacientesService.updatePacienteById(id, body);
  }

  @Delete(':id')
  async deletePacienteById(@Param('id') id: string) {
    return this.pacientesService.deletePacienteById(id);
  }
}
