import { useState, useEffect, useCallback } from 'react';
import apiClient from '../api/apiClient';
import { IProducaoAgricola, IRespostaAPI } from '../types/producaoAgricola';

export const useAgroData = (ano: number, cultura: string, regiao: string) => {
  const [data, setData] = useState<IProducaoAgricola[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const fetchData = useCallback(async () => {
    if (!cultura) return;
    setLoading(true);
    setError(null);
    try {
      let url = `/producao-agricola/por-estado/${ano}?cultura=${cultura}`;
      if (regiao && regiao !== 'Brasil') {
        url += `&regiao=${regiao}`;
      }	  
      const response = await apiClient.get<IRespostaAPI>(url, {
        params: {
          timestamp: new Date().getTime()
        }
      });

      setData(response.data.dados);

    } catch (err: any) {
      setError(err.response?.data?.message || 'Falha ao buscar os dados. Verifique a API.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, [ano, cultura, regiao]);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return { data, loading, error, refetch: fetchData };
};