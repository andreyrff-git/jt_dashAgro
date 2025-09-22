import { useState } from 'react';
import Header from '../components/Header';
import LoadingSpinner from '../components/LoadingSpinner';
import { useAgroData } from '../hooks/useAgroData';
import BarChart from '../components/BarChart';
import InteractiveMap from '../components/InteractiveMap';

type VariavelSelecionada = 'Quantidade produzida' | 'Área colhida';

const Dashboard = () => {
  const [ano, setAno] = useState<number>(2024);
  const [cultura, setCultura] = useState<string>('soja');
  const [regiao, setRegiao] = useState<string>('Brasil');
  const [variavel, setVariavel] = useState<VariavelSelecionada>('Quantidade produzida');  
  const { data, loading, error } = useAgroData(ano, cultura, regiao);

  const renderContent = () => {
    if (loading) return <LoadingSpinner />;
    if (error) return <div className="alert alert-danger mx-3">{error}</div>;
    if (!Array.isArray(data) || data.length === 0) {
      return <div className="alert alert-warning mx-3">Nenhum dado encontrado.</div>;
    }
    
    // ... (Cálculos dos indicadores) ...
    const producaoTotal = data.filter(d => d.variavelNome === 'Quantidade produzida').reduce((sum, item) => sum + item.valor, 0);
    const areaTotal = data.filter(d => d.variavelNome === 'Área colhida').reduce((sum, item) => sum + item.valor, 0);
    const numeroLocalidades = new Set(data.map(item => item.localidadeId)).size;

    return (
      <div className="row">
        {/* Indicadores */}
        <div className="col-md-4 mb-4"><div className="card text-center h-100 shadow-sm"><div className="card-body"><h6 className="card-subtitle mb-2 text-muted">Produção Total</h6><p className="card-text fs-4 fw-bold">{producaoTotal.toLocaleString('pt-BR')} T</p></div></div></div>
        <div className="col-md-4 mb-4"><div className="card text-center h-100 shadow-sm"><div className="card-body"><h6 className="card-subtitle mb-2 text-muted">Área Colhida</h6><p className="card-text fs-4 fw-bold">{areaTotal.toLocaleString('pt-BR')} ha</p></div></div></div>
        <div className="col-md-4 mb-4"><div className="card text-center h-100 shadow-sm"><div className="card-body"><h6 className="card-subtitle mb-2 text-muted">Localidades Produtoras</h6><p className="card-text fs-4 fw-bold">{numeroLocalidades}</p></div></div></div>

        {/* Gráfico */}
        <div className="col-12 mb-4">
          <div className="card shadow-sm">
            <div className="card-body">
              <div className="btn-group mb-3" role="group">
                <button 
                  type="button" 
                  className={`btn btn-sm ${variavel === 'Quantidade produzida' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setVariavel('Quantidade produzida')}
                >
                  Produção (ton)
                </button>
                <button 
                  type="button" 
                  className={`btn btn-sm ${variavel === 'Área colhida' ? 'btn-primary' : 'btn-outline-primary'}`}
                  onClick={() => setVariavel('Área colhida')}
                >
                  Área (ha)
                </button>
              </div>

              <BarChart 
                data={data}
                titulo={`Top 10 Estados por ${variavel === 'Quantidade produzida' ? 'Produção' : 'Área'} de ${cultura.charAt(0).toUpperCase() + cultura.slice(1)}`}
                variavel={variavel}
              />
            </div>
          </div>
        </div>

        {/* MAPA */}
        <div className="col-lg-12 mb-4">
            <div className="card shadow-sm h-100">
                <div className="card-header fw-bold">
                  Distribuição Geográfica - {variavel === 'Quantidade produzida' ? 'Produção' : 'Área'}
                </div>
				<div className="card-body p-0" style={{ height: '450px' }}>
				  <InteractiveMap data={data} variavel={variavel} />
				</div>
            </div>
        </div>		
      </div>
    );
  };

  return (
    <div className="bg-light" style={{minHeight: '100vh'}}>
      <Header ano={ano} setAno={setAno} cultura={cultura} setCultura={setCultura} regiao={regiao} setRegiao={setRegiao} />
      <main className="container py-4">
        {renderContent()}
      </main>
    </div>
  );
};

export default Dashboard;