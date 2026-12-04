import { useEffect, useState } from 'react';
import axios from 'axios';

export function Telao() {
  const [dados, setDados] = useState({ totalAvaliacoes: 0, mediaNPS: 0, ultimasRespostas: [] });

  const buscarDados = () => {
    // Puxa do seu Backend local
    const API_URL = 'https://fhdod-hospital-1.onrender.com/api';  
    axios.get(`${API_URL}/admin/telao`)
      .then(res => setDados(res.data))
      .catch(err => console.error("Erro ao buscar dados do telão:", err));
  };

  useEffect(() => {
    buscarDados(); // Busca na hora que abre
    const interval = setInterval(buscarDados, 10000); // Atualiza a cada 10 segundos
    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ backgroundColor: '#111827', minHeight: '100vh', color: 'white', padding: '20px', fontFamily: 'sans-serif' }}>
      
      <header style={{ display: 'flex', flexWrap: 'wrap', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px', borderBottom: '1px solid #374151', paddingBottom: '20px', gap: '10px' }}>
        <h1 style={{ fontSize: '28px', color: '#DC2626', margin: 0, flex: '1 1 100%' }}>FHDOD - Painel de Experiência</h1>
        <div style={{ fontSize: '16px', color: '#9CA3AF', flex: '1 1 100%', textAlign: 'right' }}>
          {new Date().toLocaleDateString('pt-BR')}
        </div>
      </header>

      <div style={{ display: 'flex', flexWrap: 'wrap', gap: '20px', marginBottom: '30px' }}>
        <div style={{ flex: '1 1 300px', backgroundColor: '#1F2937', padding: '30px', borderRadius: '20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '20px', color: '#9CA3AF', marginBottom: '10px', marginTop: 0 }}>Total de Avaliações</h2>
          <p style={{ fontSize: '64px', fontWeight: 'bold', margin: 0, lineHeight: 1 }}>{dados.totalAvaliacoes}</p>
        </div>
        <div style={{ flex: '1 1 300px', backgroundColor: '#1F2937', padding: '30px', borderRadius: '20px', textAlign: 'center' }}>
          <h2 style={{ fontSize: '20px', color: '#9CA3AF', marginBottom: '10px', marginTop: 0 }}>Média NPS</h2>
          <p style={{ fontSize: '64px', fontWeight: 'bold', margin: 0, lineHeight: 1, color: dados.mediaNPS >= 50 ? '#10B981' : '#F59E0B' }}>
            {Number(dados.mediaNPS).toFixed(1)}
          </p>
        </div>
      </div>

      <div style={{ backgroundColor: '#1F2937', padding: '24px', borderRadius: '20px' }}>
        <h2 style={{ fontSize: '20px', color: '#9CA3AF', marginBottom: '20px', marginTop: 0 }}>Últimas Experiências</h2>
        {dados.ultimasRespostas.length === 0 ? (
          <p style={{ color: '#6B7280' }}>Nenhuma avaliação recente.</p>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, display: 'flex', flexDirection: 'column', gap: '16px' }}>
            {dados.ultimasRespostas.map((r: any, i) => (
              <li key={i} style={{ display: 'flex', flexWrap: 'wrap', gap: '16px', alignItems: 'center', padding: '16px', backgroundColor: '#111827', borderRadius: '12px' }}>
                <div style={{ backgroundColor: r.nota_nps >= 9 ? '#065F46' : '#7F1D1D', color: r.nota_nps >= 9 ? '#34D399' : '#F87171', padding: '12px', borderRadius: '50%', fontWeight: 'bold', fontSize: '20px', minWidth: '50px', textAlign: 'center' }}>
                  {r.nota_nps}
                </div>
                <div style={{ flex: '1 1 200px' }}>
                  <p style={{ fontSize: '18px', margin: '0 0 4px 0', color: '#F3F4F6' }}>{r.ponto_positivo || 'Sem comentário'}</p>
                  <span style={{ fontSize: '14px', color: '#9CA3AF' }}>Protocolo: {r.protocolo}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
} 