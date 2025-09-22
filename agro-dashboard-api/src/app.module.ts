import { Module } from '@nestjs/common';
import { ConfigModule } from '@nestjs/config';
import { HttpModule } from '@nestjs/axios';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { ProducaoAgricolaModule } from './producao-agricola/producao-agricola.module';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true, 
    }),
    HttpModule,
    ProducaoAgricolaModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
