import { useState, useEffect } from 'react';
import axios from 'axios';
import { MessageSquare, Eye, Filter, X, Inbox } from 'lucide-react';

export function Respostas() {
  const [respostas, setRespostas] = useState<any[]>([]);
  const [carregando, setCarregando] = useState(true);
  const [respostaSelecionada, setRespostaSelecionada] = useState<any>(null);
  const [filtroSetor, setFiltroSetor] = useState('');

  // PUXA APENAS AS RESPOSTAS REAIS DO BANCO DE DADOS
  useEffect(() => {
    axios.get('http://localhost:3333/api/avaliacoes')
      .then(response => {
        setRespostas(response.data);
        setCarregando(false);
      })
      .catch(error => {
        console.error("Erro ao buscar respostas. O backend está rodando?", error);
        setCarregando(false);
        // Deixamos o array vazio. Não inventamos dados!
        setRespostas([]); 
      });
  }, []);

  const respostasFiltradas = respostas.filter(r => {
    return filtroSetor === '' || r.setor === filtroSetor;
  });

  return (
    <div className="page-content">
      <header className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h2>Respostas dos Pacientes</h2>
          <p>Avaliações reais enviadas pela pesquisa pública.</p>
        </div>
      </header>

      <div className="card" style={{ marginBottom: '1.5rem', display: 'flex', gap: '1rem', alignItems: 'center' }}>
        <Filter size={20} className="text-gray-600" />
        <select className="select-period" value={filtroSetor} onChange={e => setFiltroSetor(e.target.value)}>
          <option value="">Todos os Setores</option>
          <option value="Emergência">Emergência</option>
          <option value="Internação">Internação</option>
          <option value="Ambulatório">Ambulatório</option>
        </select>
        <button onClick={() => setFiltroSetor('')} className="btn-outline"><X size={16} /> Limpar</button>
      </div>

      <div className="card">
        {carregando ? (
          <p style={{ textAlign: 'center', padding: '2rem' }}>Buscando dados no servidor...</p>
        ) : respostasFiltradas.length === 0 ? (
          /* MENSAGEM AMIGÁVEL QUANDO NÃO HÁ RESPOSTAS */
          <div style={{ textAlign: 'center', padding: '4rem', color: '#6b7280' }}>
            <Inbox size={48} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
            <h3>Ainda não existem avaliações para este período.</h3>
            <p>Assim que um paciente responder à pesquisa, ela aparecerá aqui.</p>
          </div>
        ) : (
          <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
            <thead>
              <tr style={{ color: 'var(--text-gray)', fontSize: '0.85rem', borderBottom: '1px solid #f3f4f6' }}>
                <th style={{ padding: '1rem 0' }}>Data</th>
                <th>Setor</th>
                <th>Nota Geral</th>
                <th>Comentário</th>
                <th>Ações</th>
              </tr>
            </thead>
            <tbody>
              {respostasFiltradas.map((item) => (
                <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6', fontSize: '0.9rem' }}>
                  <td style={{ padding: '1rem 0' }}>{new Date(item.data).toLocaleString('pt-BR')}</td>
                  <td>{item.setor}</td>
                  <td><strong style={{ color: item.notaGeral >= 9 ? '#16a34a' : item.notaGeral >= 7 ? '#eab308' : '#dc2626' }}>{item.notaGeral}</strong></td>
                  <td style={{ maxWidth: '250px', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>{item.comentario}</td>
                  <td>
                    <button onClick={() => setRespostaSelecionada(item)} className="btn-outline" style={{ color: 'var(--fhdod-red)', borderColor: '#fee2e2' }}>
                      <Eye size={16} /> Ver Tudo
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>

      {/* MODAL LATERAL DE DETALHES */}
      {respostaSelecionada && (
        <div style={{ position: 'fixed', top: 0, right: 0, width: '450px', height: '100vh', background: 'white', boxShadow: '-5px 0 15px rgba(0,0,0,0.1)', padding: '2rem', zIndex: 100, overflowY: 'auto' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '2rem' }}>
            <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}><MessageSquare /> Detalhes Reais</h3>
            <button onClick={() => setRespostaSelecionada(null)} style={{ background: 'none', border: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>&times;</button>
          </div>
          
          <div style={{ marginBottom: '1.5rem', padding: '1rem', background: '#fef2f2', borderRadius: '0.5rem' }}>
            <p><strong>Data:</strong> {new Date(respostaSelecionada.data).toLocaleString('pt-BR')}</p>
            <p><strong>Setor:</strong> {respostaSelecionada.setor}</p>
            <p><strong>Nota Geral:</strong> {respostaSelecionada.notaGeral}</p>
          </div>

          {/* Aqui o backend deve retornar o JSON com as respostas exatas do paciente */}
          <h4 style={{ marginBottom: '1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>O que o paciente respondeu</h4>
          <div style={{ background: '#f9fafb', padding: '1rem', borderRadius: '0.5rem', marginBottom: '1.5rem' }}>
            {/* Exemplo de como o JSON deve vir do backend */}
            <pre style={{ fontSize: '0.8rem', whiteSpace: 'pre-wrap' }}>
              {JSON.stringify(respostaSelecionada.respostas, null, 2)}
            </pre>
          </div>

          <h4 style={{ margin: '1.5rem 0 1rem', borderBottom: '1px solid #eee', paddingBottom: '0.5rem' }}>Comentário</h4>
          <p style={{ fontStyle: 'italic', color: '#4b5563' }}>"{respostaSelecionada.comentario}"</p>
        </div>
      )}
    </div>
  );
}