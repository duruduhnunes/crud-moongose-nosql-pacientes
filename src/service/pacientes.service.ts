import { HttpException, HttpStatus, Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Paciente } from 'src/pacientes/pacientes.schema';

@Injectable()
export class PacientesService {
  constructor(
    @InjectModel(Paciente.name) private readonly pacienteModel: Model<Paciente>,
  ) {}

  async createPaciente(paciente: Paciente): Promise<Paciente> {
    const exitPaciente = await this.pacienteModel
      .findOne({ cpf: paciente.cpf })
      .exec();
    if (exitPaciente) {
      throw new HttpException(
        {
          status: HttpStatus.CONFLICT,
          error: 'Paciente com esse CPF já existe',
        },
        HttpStatus.CONFLICT,
      );
    }
    if (paciente.cpf.length !== 11) {
      throw new HttpException(
        {
          status: HttpStatus.BAD_REQUEST,
          error: 'CPF deve conter 11 caracteres',
        },
        HttpStatus.BAD_REQUEST,
      );
    }
    const createdPaciente = new this.pacienteModel(paciente);
    return createdPaciente.save();
  }

  async getAllPacientes(): Promise<Paciente[]> {
    return this.pacienteModel.find().exec();
  }

  async getPacienteByCpf(cpf: string): Promise<Paciente> {
    const Paciente = await this.pacienteModel.findOne({ cpf }).exec();
    if (!Paciente) {
      throw new HttpException(
        {
          status: HttpStatus.NOT_FOUND,
          error: 'Paciente não encontrado',
        },
        HttpStatus.NOT_FOUND,
      );
    }
    return Paciente;
  }

  async deletePacienteById(id: string) {
    await this.pacienteModel.findByIdAndDelete(id).exec();
    return {
      message: 'Paciente deletado com sucesso',
    };
  }

  async updatePacienteById(id: string, body: any): Promise<Paciente> {
    const { nome, cpf, email, age, phone } = body;
    const pacienteUpdated = await this.pacienteModel.findByIdAndUpdate(
      id,
      { nome, cpf, email, age, phone },
      { returnDocument: 'after' },
    );
    if (!pacienteUpdated) {
      throw new HttpException(
        { status: HttpStatus.NOT_FOUND, error: 'Paciente não encontrado' },
        HttpStatus.NOT_FOUND,
      );
    }
    return pacienteUpdated;
  }
}
