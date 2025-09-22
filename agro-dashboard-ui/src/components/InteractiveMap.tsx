import React, { useEffect, useState } from 'react';
import { MapContainer, TileLayer, GeoJSON } from 'react-leaflet';
import { LatLngExpression, Layer } from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { IProducaoAgricola } from '../types/producaoAgricola';

interface StateFeature {
  type: "Feature";
  properties: {
    GEOCODIGO: string;
    NOME_UF: string;
    UF_05: string;
  };
  geometry: { /* ... */ };
}

interface InteractiveMapProps {
  data: IProducaoAgricola[];
  variavel: 'Quantidade produzida' | 'Área colhida';
}

const InteractiveMap: React.FC<InteractiveMapProps> = ({ data, variavel }) => {
  const [geoJsonData, setGeoJsonData] = useState<StateFeature[] | null>(null);

  useEffect(() => {
    fetch('/data/br_states.json')
      .then(res => res.json())
      .then(json => setGeoJsonData(json.features));
  }, []);

  const producaoPorEstado = data
    .filter(item => item.variavelNome === variavel)
    .reduce((acc, item) => {
      acc[item.localidadeId] = (acc[item.localidadeId] || 0) + item.valor;
      return acc;
    }, {} as Record<string, number>);
  
  const maxValor = Math.max(...Object.values(producaoPorEstado), 0);
  
  const getColor = (valor: number) => {
    if (valor === 0 || isNaN(valor)) return '#d3d3d3';
    const intensidade = valor / maxValor;
    if (intensidade > 0.8) return '#08519c';
    if (intensidade > 0.6) return '#3182bd';
    if (intensidade > 0.4) return '#6baed6';
    if (intensidade > 0.2) return '#9ecae1';
    return '#c6dbef';
  };

  const style = (feature?: StateFeature) => {
    if (!feature) return {};
    const valor = producaoPorEstado[String(feature.properties.GEOCODIGO)] || 0;
    return {
      fillColor: getColor(valor),
      weight: 1,
      opacity: 1,
      color: 'white',
      dashArray: '3',
      fillOpacity: 0.7,
    };
  };

  const onEachFeature = (feature: StateFeature, layer: Layer) => {
    const props = feature.properties;
    const valor = producaoPorEstado[String(props.GEOCODIGO)] || 0;
    const unidade = variavel === 'Quantidade produzida' ? 'toneladas' : 'hectares';
   
    // Conteúdo do popup/tooltip formatado como HTML
    const content = `
      <strong>${props.NOME_UF} (${props.UF_05})</strong>
      <br />
      ${valor.toLocaleString('pt-BR')} ${unidade}
    `;

    layer.bindTooltip(content, {
        direction: 'top',
        sticky: true,
    });
  };
  
  if (!geoJsonData) {
    return <div className="text-center p-5">Carregando mapa...</div>;
  }
  
  const center: LatLngExpression = [-14.235, -51.925];

  return (
    <MapContainer center={center} zoom={4} style={{ height: '100%', width: '100%' }}>
      <TileLayer
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
      />
      <GeoJSON 
        key={JSON.stringify(producaoPorEstado)}
        data={geoJsonData as any} 
        style={style}
        onEachFeature={onEachFeature}
      />
    </MapContainer>
  );
};

export default InteractiveMap;