import { Global, Module } from '@nestjs/common';
import { ConfigService } from '@nestjs/config';
import { MongooseModule } from '@nestjs/mongoose';
import { MongooseService } from 'src/service/moongose.service';

@Global()
@Module({
  imports: [
    MongooseModule.forRootAsync({
      useFactory: (config: ConfigService) => ({
        uri: config.get<string>('MONGO_URI')!,
      }),
      inject: [ConfigService],
    }),
  ],
  exports: [MongooseModule, MongooseService],
  providers: [MongooseService],
})
export class dbModule {}
