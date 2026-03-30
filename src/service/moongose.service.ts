import { Injectable, OnModuleDestroy, OnModuleInit } from '@nestjs/common';
import { InjectConnection } from '@nestjs/mongoose';
import { Connection } from 'mongoose';

@Injectable()
export class MongooseService implements OnModuleInit, OnModuleDestroy {
  constructor(@InjectConnection() private readonly connection: Connection) {}

  async onModuleInit() {
    console.log('Connected to MongoDB: ', this.connection.name);
  }

  async onModuleDestroy() {
    await this.connection.close();
    console.log('Disconnected from MongoDB');
  }
}
