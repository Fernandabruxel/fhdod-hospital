import { useEffect, useState } from 'react';
import axios from 'axios';
import { Wifi } from 'lucide-react';

export function PainelGeral() {
  const [dados, setDados] = useState({ total: 0, nps: 0 });
  const [recentes, setRecentes] = useState([]);

  useEffect(() => {
    const API_URL = 'https://fhdod-hospital.onrender.com/api'; 
    axios.get(`${API_URL}/avaliacoes/dashboard`).then(res => {
      setDados({ total: res.data.total, nps: res.data.nps_medio });
    }).catch(console.error);
    axios.get(`${API_URL}/avaliacoes/recentes`).then(res => {
      setRecentes(res.data);
    }).catch(console.error);
  }, []);

  return (
    <div>
      <header className="header-dashboard">
        <h1>Olá, Administrador!</h1>
        <p>Acompanhe o desempenho da pesquisa de satisfação.</p>
      </header>

      <div className="cards-grid">
        <div className="metric-card">
          <h3>Total de Avaliações</h3>
          <div className="value">{dados.total}</div>
        </div>
        <div className="metric-card">
          <h3>Média NPS</h3>
          <div className="value">{Number(dados.nps).toFixed(1)}</div>
        </div>
        <div className="metric-card">
          <h3>Taxa de Resposta</h3>
          <div className="value" style={{color: '#10B981'}}>89%</div>
        </div>
        <div className="metric-card">
          <h3>Última Atualização</h3>
          <div className="value" style={{fontSize: '20px'}}>Agora</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h2>Últimas 5 Avaliações Recebidas</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {recentes.length === 0 ? <p style={{color: '#6B7280'}}>Nenhuma avaliação recente.</p> : null}
            {recentes.map((r: any, i) => (
              <li key={i} style={{ padding: '12px 0', borderBottom: '1px solid #E5E7EB' }}>
                <strong style={{ color: r.nota_nps >= 9 ? '#10B981' : '#DC2626' }}>NPS: {r.nota_nps}</strong> 
                <span style={{ fontSize: '14px', color: '#6B7280', marginLeft: '12px' }}>
                  {r.ponto_positivo || 'Sem comentário'}
                </span>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="chart-card">
          <h2>Status do Sistema</h2>
          <p style={{ color: '#10B981', fontWeight: 'bold', display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '16px' }}>
            <Wifi size={20} /> Online e Conectado
          </p>
          <p style={{ fontSize: '14px', color: '#6B7280', lineHeight: '1.5' }}>
            Dados lidos em tempo real do banco MySQL.
          </p>
        </div>
      </div>
    </div>
  );
} 