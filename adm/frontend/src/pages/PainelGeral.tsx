import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { MessageSquare, Star, Smile, Calendar, TrendingUp, Heart, ArrowRight } from 'lucide-react';

const npsData = [
  { mes: 'Jul', nps: 50 }, { mes: 'Ago', nps: 60 }, { mes: 'Set', nps: 70 },
  { mes: 'Out', nps: 65 }, { mes: 'Nov', nps: 72 }, { mes: 'Dez', nps: 75 },
];

const setorData = [
  { name: 'Emergência', value: 87, color: '#dc2626' },
  { name: 'Internação', value: 71, color: '#f87171' },
  { name: 'Ambulatório', value: 78, color: '#fca5a5' },
];

export function PainelGeral() {
  return (
    <div className="page-content">
      <header className="page-header">
        <div>
          <h2>Olá, Administrador!</h2>
          <p>Acompanhe o desempenho da pesquisa de satisfação do hospital.</p>
        </div>
        <div className="header-actions">
          <select className="select-period">
            <option>Últimos 6 meses</option>
            <option>Últimos 7 dias</option>
            <option>Últimos 30 dias</option>
          </select>
          <div className="user-profile">
            <span className="avatar">A</span>
            <span>Administrador</span>
          </div>
        </div>
      </header>

      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-icon bg-red-100 text-red-600"><MessageSquare size={24} /></div>
          <div>
            <h3>1.284</h3>
            <p>Respostas totais</p>
            <span className="trend positive">↑ +12%</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-pink-100 text-pink-600"><Star size={24} /></div>
          <div>
            <h3>4,6/5</h3>
            <p>Satisfação média</p>
            <span className="trend positive">↑ +0,1</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-red-100 text-red-600"><Smile size={24} /></div>
          <div>
            <h3>72</h3>
            <p>NPS do hospital</p>
            <span className="trend positive">↑ +3</span>
          </div>
        </div>
        <div className="stat-card">
          <div className="stat-icon bg-gray-100 text-gray-600"><Calendar size={24} /></div>
          <div>
            <h3 className="text-lg">Hoje, 14:32</h3>
            <p>Última atualização</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="card chart-card">
          <h3><TrendingUp size={20} className="text-red-600"/> Evolução do NPS</h3>
          <div className="chart-container">
            <ResponsiveContainer width="100%" height={250}>
              <LineChart data={npsData}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="mes" axisLine={false} tickLine={false} />
                <YAxis axisLine={false} tickLine={false} />
                <Tooltip />
                <Line type="monotone" dataKey="nps" stroke="#dc2626" strokeWidth={3} dot={{ r: 4, fill: '#dc2626' }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="card chart-card">
          <h3><Smile size={20} className="text-red-600"/> Satisfação por setor</h3>
          <div className="sector-chart-container">
            <ResponsiveContainer width="50%" height={200}>
              <PieChart>
                <Pie data={setorData} innerRadius={60} outerRadius={80} paddingAngle={5} dataKey="value">
                  {setorData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={entry.color} />
                  ))}
                </Pie>
              </PieChart>
            </ResponsiveContainer>
            <div className="sector-legend">
              {setorData.map(setor => (
                <div key={setor.name} className="legend-item">
                  <span className="dot" style={{ backgroundColor: setor.color }}></span>
                  <span>{setor.name}</span>
                  <strong>{setor.value}%</strong>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="card recent-card">
          <div className="card-header">
            <h3><MessageSquare size={20} className="text-red-600"/> Avaliações recentes</h3>
            <a href="/respostas" className="link-red">Ver todas →</a>
          </div>
          <div className="recent-list">
            <div className="recent-item">
              <p>"Ótimo atendimento!"</p>
              <span className="time">há 2 min</span>
            </div>
            <div className="recent-item">
              <p>"Equipe muito atenciosa."</p>
              <span className="time">há 15 min</span>
            </div>
            <div className="recent-item">
              <p>"Esperei um pouco, mas fui bem atendida."</p>
              <span className="time">há 32 min</span>
            </div>
          </div>
        </div>
      </div>

      <div className="institutional-footer">
        <span style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><Heart size={20} /> Juntos por uma experiência ainda melhor.</span>
        <button className="btn-primary" style={{ width: 'auto', padding: '0.5rem 1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          Gerenciar perguntas <ArrowRight size={16} />
        </button>
      </div>
    </div>
  );
}