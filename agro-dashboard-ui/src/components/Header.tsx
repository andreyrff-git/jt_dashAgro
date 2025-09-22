import React from 'react';

interface HeaderProps {
  ano: number;
  setAno: (ano: number) => void;
  cultura: string;
  setCultura: (cultura: string) => void;
  regiao: string;
  setRegiao: (regiao: string) => void;  
}

// Lista de opções para os filtros
const ANOS_DISPONIVEIS = [2024, 2023, 2022, 2021, 2020, 2019]; // IBGE tem dados até 2024 para a tabela 1612
const CULTURAS_DISPONIVEIS = ['soja', 'milho', 'trigo', 'cana', 'feijao', 'arroz'];
const REGIOES_DISPONIVEIS = ['Brasil', 'Norte', 'Nordeste', 'Centro-Oeste', 'Sudeste', 'Sul'];

const Header: React.FC<HeaderProps> = ({ ano, setAno, cultura, setCultura, regiao, setRegiao }) => {
  return (
    <header className="bg-white p-3 mb-4 border-bottom shadow-sm sticky-top">
      <div className="container d-flex flex-column flex-md-row justify-content-between align-items-center">
        <h1 className="h4 mb-2 mb-md-0 text-primary">Dashboard Agrícola</h1>
        <div className="d-flex gap-3">
          <div className="col">
            <label htmlFor="regiao-select" className="form-label small mb-0">Região</label>
            <select
              id="regiao-select"
              className="form-select"
              value={regiao}
              onChange={(e) => setRegiao(e.target.value)}>
              {REGIOES_DISPONIVEIS.map(r => <option key={r} value={r}>{r}</option>)}
            </select>
          </div>		
          <div className="col">
            <label htmlFor="cultura-select" className="form-label small mb-0">Cultura</label>
            <select
              id="cultura-select"
              className="form-select"
              value={cultura}
              onChange={(e) => setCultura(e.target.value)}
            >
              {CULTURAS_DISPONIVEIS.map(c => (
                <option key={c} value={c}>{c.charAt(0).toUpperCase() + c.slice(1)}</option>
              ))}
            </select>
          </div>
          <div className="col">
            <label htmlFor="ano-select" className="form-label small mb-0">Ano</label>
            <select
              id="ano-select"
              className="form-select"
              value={ano}
              onChange={(e) => setAno(Number(e.target.value))}
            >
              {ANOS_DISPONIVEIS.map(a => <option key={a} value={a}>{a}</option>)}
            </select>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;