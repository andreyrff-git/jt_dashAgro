import { Controller, Get, Param, Query, ParseIntPipe, BadRequestException } from '@nestjs/common';
import { ProducaoAgricolaService } from './producao-agricola.service';

@Controller('producao-agricola')
export class ProducaoAgricolaController {
  constructor(private readonly producaoAgricolaService: ProducaoAgricolaService) {}

  /* Endpoint para obter dados por MUNICÍPIO. => Implementação futura  */
  @Get('por-municipio/:ano')
  async getDadosPorMunicipio(
    @Param('ano', ParseIntPipe) ano: number,
    @Query('cultura') cultura: string,
    @Query('regiao') regiao?: string, 	
  ) {
    if (!cultura) throw new BadRequestException('O parâmetro "cultura" é obrigatório.');
    // return await this.producaoAgricolaService.getDadosPorMunicipio(ano, cultura, regiao);
  }

  /* Endpoint para obter dados por ESTADO. */
  @Get('por-estado/:ano')
  async getDadosPorEstado(
    @Param('ano', ParseIntPipe) ano: number,
    @Query('cultura') cultura: string,
    @Query('regiao') regiao?: string, 	
  ) {
	  
    if (!cultura) throw new BadRequestException('O parâmetro "cultura" é obrigatório.');
    return await this.producaoAgricolaService.getDadosPorEstado(ano, cultura, regiao);
  }
}