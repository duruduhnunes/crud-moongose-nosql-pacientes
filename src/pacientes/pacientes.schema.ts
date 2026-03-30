import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { randomUUID } from 'crypto';
import { HydratedDocument } from 'mongoose';

@Schema({ timestamps: true })
export class Paciente {
  @Prop({ type: String, default: randomUUID, unique: true })
  id!: string;
  @Prop({ type: String, required: true })
  nome!: string;
  @Prop({ type: String, required: true, unique: true })
  cpf!: string;
  @Prop({ type: Number, required: true })
  age: number;
  @Prop({ type: String, required: true, unique: true })
  email!: string;
  @Prop({ type: String, required: true })
  phone!: string;
}

export const PacienteSchema = SchemaFactory.createForClass(Paciente);
export type PacienteDocument = HydratedDocument<Paciente>;
