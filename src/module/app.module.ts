import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { dbModule } from './db.module';
import { PacientesModule } from './pacientes.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    dbModule,
    PacientesModule,
  ],
})
export class AppModule {}
