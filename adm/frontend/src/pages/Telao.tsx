import { useEffect, useState } from 'react';
import axios from 'axios';
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import './Telao.css';

// Dados fixos (você pode integrar com o banco depois se quiser)
const npsData = [
  { mes: 'Jul', nps: 50 }, { mes: 'Ago', nps: 60 }, { mes: 'Set', nps: 70 },
  { mes: 'Out', nps: 65 }, { mes: 'Nov', nps: 72 }, { mes: 'Dez', nps: 75 },
];

const setores = [
  { nome: 'Emergência', satisfacao: 87 },
  { nome: 'Internação', satisfacao: 71 },
  { nome: 'Ambulatório', satisfacao: 78 },
];

// Tipagem para as experiências reais
interface Experiencia {
  id: string | number;
  comentario: string;
  data: string;
}

export function Telao() {
  const [horaAtual, setHoraAtual] = useState(new Date().toLocaleTimeString('pt-BR'));
  const [experiencias, setExperiencias] = useState<Experiencia[]>([]); // Estado para os dados reais

  // Relógio da TV
  useEffect(() => {
    const timer = setInterval(() => {
      setHoraAtual(new Date().toLocaleTimeString('pt-BR'));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  // Busca automática das avaliações reais
  useEffect(() => {
    const buscarAvaliacoes = async () => {
      try {
        // Substitua pela URL real do seu backend que retorna as avaliações
        const response = await axios.get('http://localhost:3333/api/avaliacoes');
        
        // Pega as 5 últimas avaliações que têm comentário, da mais recente para a mais antiga
        const todasAvaliacoes = response.data || [];
        const apenasComComentario = todasAvaliacoes
          .filter((av: any) => av.comentario && av.comentario.trim() !== '')
          .sort((a: any, b: any) => new Date(b.data).getTime() - new Date(a.data).getTime())
          .slice(0, 5); // Pega apenas as 5 últimas

        setExperiencias(apenasComComentario);
      } catch (error) {
        console.error("Erro ao buscar avaliações no servidor:", error);
      }
    };

    buscarAvaliacoes(); // Busca logo que a tela abre
    const interval = setInterval(buscarAvaliacoes, 60000); // Atualiza a cada 1 minuto (60000 ms)

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="telao-container">
      
      <header className="telao-header">
        <div className="header-left">
          <h1 className="logo-text">FHOD</h1>
          <span className="pulse-badge">FH Pulse</span>
          <h2 className="header-title">EXPERIÊNCIA DO PACIENTE</h2>
        </div>
        <div className="header-right">
          <div className="date-text">
            {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
          </div>
          <div className="time-text">{horaAtual}</div>
        </div>
      </header>

      <div className="main-grid">
        
        {/* COLUNA ESQUERDA */}
        <div className="left-column">
          <div className="card nps-card">
            <p className="nps-label">NPS DO HOSPITAL</p>
            <p className="nps-value">+72</p>
          </div>

          <div className="classification-grid">
            <div className="card class-card promotores">
              <h3>Promotores</h3>
              <p>78%</p>
            </div>
            <div className="card class-card neutros">
              <h3>Neutros</h3>
              <p>16%</p>
            </div>
            <div className="card class-card detratores">
              <h3>Detratores</h3>
              <p>6%</p>
            </div>
          </div>

          <div className="card chart-card">
            <h3>Evolução do NPS (Últimos meses)</h3>
            <div className="chart-container">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={npsData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#e2e8f0" vertical={false} />
                  <XAxis dataKey="mes" stroke="#64748b" axisLine={false} tickLine={false} />
                  <YAxis stroke="#64748b" axisLine={false} tickLine={false} domain={[0, 100]} />
                  <Tooltip contentStyle={{ backgroundColor: '#ffffff', borderColor: '#e2e8f0', color: '#1e293b', borderRadius: '0.5rem' }} />
                  <Line type="monotone" dataKey="nps" stroke="#dc2626" strokeWidth={4} dot={{ r: 6, fill: '#dc2626', strokeWidth: 2, stroke: '#fff' }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>
        </div>

        {/* COLUNA DIREITA */}
        <div className="right-column">
          <div className="card sector-card">
            <h3 className="card-title">Satisfação por Setor</h3>
            <div className="sector-list">
              {setores.map(setor => {
                const isPositive = setor.satisfacao >= 80;
                return (
                  <div key={setor.nome}>
                    <div className="sector-info">
                      <span>{setor.nome}</span>
                      <strong className={`sector-percent ${isPositive ? 'positive' : 'warning'}`}>
                        {setor.satisfacao}%
                      </strong>
                    </div>
                    <div className="progress-bar-bg">
                      <div className={`progress-bar-fill ${isPositive ? 'fill-positive' : 'fill-warning'}`} style={{ width: `${setor.satisfacao}%` }}></div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          <div className="card reviews-card">
            <h3 className="card-title">Últimas Experiências</h3>
            <div className="reviews-list">
              {/* Se não houver nenhuma avaliação real, mostra uma mensagem padrão */}
              {experiencias.length === 0 ? (
                <p style={{ color: '#94a3b8', fontStyle: 'italic', textAlign: 'center', marginTop: '2rem' }}>
                  Aguardando novas avaliações...
                </p>
              ) : (
                experiencias.map((exp) => (
                  <div key={exp.id} className="review-item">
                    <p className="review-text">"{exp.comentario}"</p>
                    <span className="review-author">
                      Paciente Anônimo • {new Date(exp.data).toLocaleDateString('pt-BR')}
                    </span>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>

      <footer className="telao-footer">
        Sua opinião nos ajuda a cuidar ainda melhor.
      </footer>
    </div>
  );
}