import { Injectable, Logger, HttpException, HttpStatus } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom, map } from 'rxjs';
import { ProducaoAgricolaDTO, RespostaProducaoAgricolaDTO } from '../common/dto/producao-agricola.dto';
import { ESTADO_REGIAO_MAP } from '../common/data/regioes.data'; 

// MAPA DE CULTURAS para Tabela 1612, Classificação c81
const CULTURAS_MAP_1612 = {
  'soja': '2713', 'milho': '2711', 'trigo': '2716', 'cana': '2696', 'feijao': '2702', 'arroz': '2692',
};

@Injectable()
export class ProducaoAgricolaService {
  private readonly logger = new Logger(ProducaoAgricolaService.name);
  private readonly SIDRA_API_BASE_URL = 'https://apisidra.ibge.gov.br/values/t/1612';

  constructor(private readonly httpService: HttpService) {}
  
  async getDadosPorMunicipio(ano: number, cultura: string, regiao?: string): Promise<RespostaProducaoAgricolaDTO> {
    const culturaId = CULTURAS_MAP_1612[cultura.toLowerCase()];
    if (!culturaId) {
      throw new HttpException(`Cultura '${cultura}' é inválida.`, HttpStatus.BAD_REQUEST);
    }
    const urlProducao = `${this.SIDRA_API_BASE_URL}/n3/all/v/214/p/${ano}/c81/${culturaId}`;
    const urlArea = `${this.SIDRA_API_BASE_URL}/n3/all/v/216/p/${ano}/c81/${culturaId}`;
    return null;
  }

  async getDadosPorEstado(ano: number, cultura: string, regiao?: string): Promise<RespostaProducaoAgricolaDTO> {
    const culturaId = CULTURAS_MAP_1612[cultura.toLowerCase()];
    if (!culturaId) {
      throw new HttpException(`Cultura '${cultura}' é inválida.`, HttpStatus.BAD_REQUEST);
    }

    try {
      const urlProducao = `${this.SIDRA_API_BASE_URL}/n3/all/v/214/p/${ano}/c81/${culturaId}/d/2`;
      const resProducao = await firstValueFrom(this.httpService.get<any[]>(urlProducao));
      const dadosProducao = this.normalizarDadosPorEstado(resProducao.data);

      const urlArea = `${this.SIDRA_API_BASE_URL}/n3/all/v/216/p/${ano}/c81/${culturaId}/d/2`;
      const resArea = await firstValueFrom(this.httpService.get<any[]>(urlArea));
      const dadosArea = this.normalizarDadosPorEstado(resArea.data);

      let dadosCombinados = [...dadosProducao, ...dadosArea];
	  
      if (regiao && regiao !== 'Brasil') {
        dadosCombinados = dadosCombinados.filter(
          item => ESTADO_REGIAO_MAP[item.localidadeId] === regiao
        );
      }	  
	  
      const respostaFinal = {
        filtros: { ano, cultura, nivel: 'estado', regiao: regiao || 'Brasil' },
        dados: dadosCombinados,
      };	  

      return respostaFinal;

    } catch (error) {
      const errorMessage = error.response?.data ? JSON.stringify(error.response.data) : error.message;
      this.logger.error(`Falha ao buscar dados por ESTADO: ${errorMessage}`);
      throw new HttpException('Não foi possível obter os dados do IBGE por Estado.', HttpStatus.SERVICE_UNAVAILABLE);
    }
  }

	private normalizarDadosPorEstado(dados: any): ProducaoAgricolaDTO[] {
		if (!Array.isArray(dados) || dados.length <= 1) {
		  this.logger.warn('Dados não são um array válido ou estão vazios. Normalização interrompida.');
		  return [];
		}

		const cabecalho = dados[0];
		const corpo = dados.slice(1);

		const dadosMapeados = corpo.map((item, index) => {

		  const itemMapeado = {
			localidadeId: item['D1C'],
			localidadeNome: item['D1N'],
			variavelId: item['D2C'],
			variavelNome: item['D2N'],
			unidade: item['MN'],
			valor: Number(item['V']),
			cultura: item['D4N'],
			ano: item['D3C'],
			latitude: 0,
			longitude: 0,
		  };

		  return itemMapeado;
		});

		const dadosFiltrados = dadosMapeados.filter(item => !isNaN(item.valor));

		return dadosFiltrados;
	}
  
	private normalizarDadosPorMunicipio(dados: any): ProducaoAgricolaDTO[] {
		if (!Array.isArray(dados) || dados.length <= 1) {
			return [];
		}

		const cabecalho = dados[0];
		const corpo = dados.slice(1);

		const dadosMapeados = corpo.map((item, index) => {

			const itemMapeado = {
				localidadeId: item['D1C'],
				localidadeNome: item['D1N'],
				variavelId: item['D2C'],
				variavelNome: item['D2N'],
				unidade: item['MN'],
				valor: Number(item['V']),
				cultura: item['D4N'],
				ano: item['D3C'],
				latitude: 0,
				longitude: 0,
			};

			return itemMapeado;
		});

		const dadosFiltrados = dadosMapeados.filter(item => !isNaN(item.valor));

		return dadosFiltrados;
	}
}