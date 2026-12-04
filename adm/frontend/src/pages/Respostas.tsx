import { useEffect, useState } from 'react';
import axios from 'axios';
import { Inbox } from 'lucide-react';

export function Respostas() {
  const [respostas, setRespostas] = useState([]);

  useEffect(() => {
    const API_URL = 'https://fhdod-hospital.onrender.com/api'; 
    axios.get(`${API_URL}/avaliacoes`)
      .then(res => setRespostas(res.data))
      .catch(console.error);
  }, []);

  return (
    <div>
      <header className="header-dashboard">
        <h1>Respostas dos Pacientes</h1>
        <p>Avaliações reais enviadas pela pesquisa pública.</p>
      </header>

      <div className="chart-card" style={{ marginTop: '20px' }}>
        {respostas.length === 0 ? (
          <div style={{ textAlign: 'center', padding: '60px 0', color: '#6B7280' }}>
            <Inbox size={48} style={{ margin: '0 auto 16px auto', color: '#D1D5DB' }} />
            <h3 style={{ fontSize: '20px', color: '#111827' }}>Ainda não existem avaliações.</h3>
            <p>Assim que um paciente responder à pesquisa, ela aparecerá aqui.</p>
          </div>
        ) : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {respostas.map((r: any, i) => (
              <li key={i} style={{ padding: '16px', borderBottom: '1px solid #F3F4F6', display: 'flex', alignItems: 'center', gap: '16px' }}>
                <div style={{ 
                  backgroundColor: r.nota_nps >= 9 ? '#D1FAE5' : r.nota_nps >= 7 ? '#FEF3C7' : '#FEE2E2', 
                  color: r.nota_nps >= 9 ? '#065F46' : r.nota_nps >= 7 ? '#92400E' : '#991B1B',
                  padding: '12px', borderRadius: '50%', fontWeight: 'bold', minWidth: '45px', textAlign: 'center'
                }}>
                  {r.nota_nps}
                </div>
                <div>
                  <p style={{ margin: 0, fontWeight: '500', color: '#374151' }}>{r.ponto_positivo || 'Sem comentário.'}</p>
                  <span style={{ fontSize: '13px', color: '#9CA3AF' }}>Data: {r.data_atendimento} | Turno: {r.turno}</span>
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
} 