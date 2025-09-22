import { Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ProducaoAgricolaService } from './producao-agricola.service';
import { ProducaoAgricolaController } from './producao-agricola.controller';

@Module({
  imports: [HttpModule],	
  controllers: [ProducaoAgricolaController],
  providers: [ProducaoAgricolaService],
})
export class ProducaoAgricolaModule {}
