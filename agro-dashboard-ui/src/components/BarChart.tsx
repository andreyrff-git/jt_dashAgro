import React from 'react';
import { Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
  TooltipItem,
} from 'chart.js';
import { IProducaoAgricola } from '../types/producaoAgricola';

// Registro dos componentes do Chart.js
ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

interface BarChartProps {
  data: IProducaoAgricola[];
  titulo: string;
  variavel: 'Quantidade produzida' | 'Área colhida';
}

  const BarChart: React.FC<BarChartProps> = ({ data, titulo, variavel }) => {
  const dadosFiltrados = data.filter(item => item.variavelNome === variavel);
  
  const producaoPorLocalidade = dadosFiltrados.reduce((acc, item) => {
    acc[item.localidadeNome] = (acc[item.localidadeNome] || 0) + item.valor;
    return acc;
  }, {} as Record<string, number>);

  const top10 = Object.entries(producaoPorLocalidade)
    .sort(([, a], [, b]) => b - a)
    .slice(0, 10);
  
  const chartData = {
    // Os rótulos (eixo Y) são os nomes dos estados
    labels: top10.map(([localidade]) => localidade),
    datasets: [
      {
        label: variavel === 'Quantidade produzida' ? 'Produção (toneladas)' : 'Área (hectares)',
        data: top10.map(([, valor]) => valor),
        backgroundColor: variavel === 'Quantidade produzida' 
          ? 'rgba(54, 162, 235, 0.7)'   // Azul para produção
          : 'rgba(75, 192, 192, 0.7)',   // Verde para área
        borderColor: variavel === 'Quantidade produzida' 
          ? 'rgba(54, 162, 235, 1)'
          : 'rgba(75, 192, 192, 1)',
        borderWidth: 1,
      },
    ],
  };

  const options = {
    indexAxis: 'y' as const,
    responsive: true,
    maintainAspectRatio: false, 
    plugins: {
      legend: { display: false },
      title: { display: true, text: titulo, font: { size: 16 } },
      tooltip: {
        callbacks: {
          label: function(context: TooltipItem<'bar'>) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.x !== null) {
              label += context.parsed.x.toLocaleString('pt-BR');
            }
            return label;
          }
        }
      }
    },
    scales: {
      x: {
        ticks: {
          callback: function(value: any) {
            if (value >= 1000000) return `${(value / 1000000).toFixed(1)}M`;
            if (value >= 1000) return `${(value / 1000).toFixed(0)}k`;
            return value;
          },
        },
      },
    },
  };

  return (
    <div style={{ position: 'relative', height: '400px' }}>
      <Bar options={options} data={chartData} />
    </div>
  );
};

export default BarChart;