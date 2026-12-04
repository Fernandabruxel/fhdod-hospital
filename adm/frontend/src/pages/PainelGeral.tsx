import { useEffect, useState } from 'react';
import axios from 'axios';
import { Wifi, Activity, Star, MessageSquare } from 'lucide-react';

export function PainelGeral() {
  const [dados, setDados] = useState({ total: 0, nps: 0 });
  const [recentes, setRecentes] = useState([]);

  useEffect(() => {
    const API_URL = 'https://fhdod-hospital-1.onrender.com/api';  
    axios.get(`${API_URL}/avaliacoes/dashboard`).then(res => setDados({ total: res.data.total, nps: res.data.nps_medio })).catch(console.error);
    axios.get(`${API_URL}/avaliacoes/recentes`).then(res => setRecentes(res.data)).catch(console.error);
  }, []);

  return (
    <div>
      <header className="header-dashboard">
  <h1 style={{ fontSize: '24px', wordBreak: 'break-word' }}>Olá, Administrador</h1>
  <p>Bem-vindo ao painel de controle do FHDOD.</p>
</header>

      <div className="cards-grid">
        <div className="metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0 }}>Total</h3>
            <MessageSquare size={24} color="#DC2626" />
          </div>
          <div className="value">{dados.total}</div>
        </div>
        
        <div className="metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0 }}>Média NPS</h3>
            <Activity size={24} color="#F59E0B" />
          </div>
          <div className="value">{Number(dados.nps).toFixed(1)}</div>
        </div>
        
        <div className="metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0 }}>Satisfação</h3>
            <Star size={24} color="#10B981" />
          </div>
          <div className="value" style={{color: '#10B981'}}>89%</div>
        </div>

        <div className="metric-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            <h3 style={{ margin: 0 }}>Status</h3>
            <Wifi size={24} color="#10B981" />
          </div>
          <div className="value" style={{fontSize: '24px', marginTop: '8px'}}>Online</div>
        </div>
      </div>

      <div className="charts-grid">
        <div className="chart-card">
          <h2>Últimas Avaliações</h2>
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {recentes.length === 0 ? <p style={{color: '#6B7280'}}>Nenhuma avaliação.</p> : null}
            {recentes.map((r: any, i) => (
              <li key={i} style={{ padding: '16px 0', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: '16px', flexWrap: 'wrap' }}>
                <div style={{ backgroundColor: r.nota_nps >= 9 ? '#D1FAE5' : '#FEE2E2', color: r.nota_nps >= 9 ? '#065F46' : '#991B1B', padding: '10px', borderRadius: '50%', fontWeight: 'bold', minWidth: '40px', textAlign: 'center' }}>
                  {r.nota_nps}
                </div>
                <div style={{ flex: 1, minWidth: '200px' }}>
                  <p style={{ margin: 0, fontWeight: '500', color: '#374151' }}>{r.ponto_positivo || 'Sem comentário.'}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
        
        <div className="chart-card">
          <h2>Status</h2>
          <div style={{ backgroundColor: '#ECFDF5', padding: '20px', borderRadius: '12px', display: 'flex', gap: '12px', alignItems: 'center' }}>
            <Wifi size={24} color="#10B981" />
            <p style={{ margin: 0, color: '#065F46', fontWeight: 'bold' }}>Conectado ao Banco</p>
          </div>
        </div>
      </div>
    </div>
  );
} 