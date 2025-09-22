export interface IProducaoAgricola {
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

export interface IRespostaAPI {
  filtros: { 
    ano: number; 
    cultura: string; 
    nivel?: string;
    };
  dados: IProducaoAgricola[];
}