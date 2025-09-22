export class ProducaoAgricolaDTO {
  localidadeId: string; 
  localidadeNome: string; 
  variavelId: string;
  variavelNome: 'Quantidade produzida' | 'Área colhida';
  unidade: string;
  valor: number;
  cultura: string;
  latitude: number; 
  longitude: number;
}

// DTO para a resposta completa da API, incluindo filtros 
export class RespostaProducaoAgricolaDTO { 
	filtros: { 
		ano: number; 
		cultura: string; 
		nivel?: string;
		};
	dados: ProducaoAgricolaDTO[]; 
}