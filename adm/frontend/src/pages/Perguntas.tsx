import { useState, useEffect } from 'react';
import axios from 'axios';
import { Plus, Edit2, Trash2, X, AlertCircle } from 'lucide-react';

// Lista EXATA das perguntas da sua pesquisa pública (Fallback)
const perguntasReais = [
  { id: 1, texto: 'Qual o turno do seu atendimento?', tipo: 'Múltipla escolha' },
  { id: 2, texto: 'Quem está respondendo esta pesquisa?', tipo: 'Múltipla escolha' },
  { id: 3, texto: 'Qual o tipo do seu atendimento?', tipo: 'Múltipla escolha' },
  { id: 4, texto: 'Atendimento da Recepção', tipo: 'Escala 1-5' },
  { id: 5, texto: 'Tempo de Espera', tipo: 'Escala 1-5' },
  { id: 6, texto: 'Clareza das Informações', tipo: 'Escala 1-5' },
  { id: 7, texto: 'Atendimento da Enfermagem', tipo: 'Escala 1-5' },
  { id: 8, texto: 'Atendimento Médico', tipo: 'Escala 1-5' },
  { id: 9, texto: 'Estrutura do Hospital', tipo: 'Escala 1-5' },
];

export function Perguntas() {
  const [perguntas, setPerguntas] = useState<any[]>(perguntasReais); 
  const [modalAberto, setModalAberto] = useState(false);
  const [perguntaEditando, setPerguntaEditando] = useState<any>(null);
  const [formulario, setFormulario] = useState({ texto: '', tipo: 'Escala 1-5' });

  // Busca do Banco de Dados
  useEffect(() => {
    // Dica: Em produção, troque 'http://localhost:3333' por uma variável de ambiente
    axios.get('http://localhost:3333/api/perguntas')
      .then(response => {
        if (response.data && response.data.length > 0) {
          setPerguntas(response.data);
        }
      })
      .catch(error => {
        // CORREÇÃO 1: Adicionado o console.error para resolver o aviso do TS
        console.error("Erro ao buscar perguntas no banco:", error);
        console.log("Usando perguntas locais como fallback.");
      });
  }, []);

  const handleNovaPergunta = () => {
    setPerguntaEditando(null);
    setFormulario({ texto: '', tipo: 'Escala 1-5' });
    setModalAberto(true);
  };

  const handleEditar = (pergunta: any) => {
    setPerguntaEditando(pergunta);
    setFormulario({ texto: pergunta.texto, tipo: pergunta.tipo });
    setModalAberto(true);
  };

  const handleSalvar = async () => {
    if (!formulario.texto.trim()) return alert('Digite a pergunta!');

    try {
      if (perguntaEditando) {
        await axios.put(`http://localhost:3333/api/perguntas/${perguntaEditando.id}`, formulario);
        setPerguntas(perguntas.map(p => p.id === perguntaEditando.id ? { ...p, ...formulario } : p));
      } else {
        const response = await axios.post('http://localhost:3333/api/perguntas', formulario);
        
        // CORREÇÃO 2: Garante que a nova pergunta tenha um ID válido vindo do backend
        const novaPergunta = response.data && response.data.id 
          ? response.data 
          : { id: Date.now(), ...formulario }; // Cria um ID temporário se o backend não devolver

        setPerguntas([...perguntas, novaPergunta]);
      }
      setModalAberto(false);
    } catch (error) {
      console.error("Erro ao salvar pergunta:", error); // CORREÇÃO 1
      alert("Erro ao salvar. Verifique se o backend está rodando.");
    }
  };

  const handleExcluir = async (id: number) => {
    if (confirm('Tem certeza que deseja excluir esta pergunta? Isso pode afetar o histórico de respostas.')) {
      try {
        await axios.delete(`http://localhost:3333/api/perguntas/${id}`);
        setPerguntas(perguntas.filter(p => p.id !== id));
      } catch (error) {
        console.error("Erro ao excluir pergunta:", error); // CORREÇÃO 1
        alert("Erro ao excluir.");
      }
    }
  };

  return (
    <div className="page-content">
      <header className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h2>Gestão de Perguntas</h2>
          <p>Estas são as perguntas que aparecem na pesquisa do paciente.</p>
        </div>
        <button onClick={handleNovaPergunta} className="btn-primary">
          <Plus size={18} /> Nova Pergunta
        </button>
      </header>

      <div className="card">
        <table style={{ width: '100%', borderCollapse: 'collapse', textAlign: 'left' }}>
          <thead>
            <tr style={{ color: 'var(--text-gray)', fontSize: '0.85rem', borderBottom: '1px solid #f3f4f6' }}>
              <th style={{ padding: '1rem 0' }}>Pergunta</th>
              <th>Tipo de Resposta</th>
              <th>Ações</th>
            </tr>
          </thead>
          <tbody>
            {perguntas.map((item) => (
              <tr key={item.id} style={{ borderBottom: '1px solid #f3f4f6', fontSize: '0.9rem' }}>
                <td style={{ padding: '1rem 0', fontWeight: '500' }}>{item.texto}</td>
                <td>{item.tipo}</td>
                <td>
                  <div style={{ display: 'flex', gap: '0.5rem' }}>
                    <button onClick={() => handleEditar(item)} className="btn-outline" style={{ padding: '0.4rem' }}><Edit2 size={16} /></button>
                    <button onClick={() => handleExcluir(item.id)} className="btn-outline" style={{ padding: '0.4rem', color: '#dc2626', borderColor: '#fee2e2' }}><Trash2 size={16} /></button>
                  </div>
                </td>
              </tr>
            ))}

            {/* CORREÇÃO 3: Estado vazio da tabela */}
            {perguntas.length === 0 && (
              <tr>
                <td colSpan={3} style={{ textAlign: 'center', padding: '3rem', color: '#6b7280' }}>
                  <AlertCircle size={32} style={{ margin: '0 auto 1rem', opacity: 0.5 }} />
                  <p>Nenhuma pergunta cadastrada no momento.</p>
                  <p style={{ fontSize: '0.85rem' }}>Clique em "Nova Pergunta" para começar.</p>
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>

      {/* Modal de Edição/Criação */}
      {modalAberto && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h3>{perguntaEditando ? 'Editar Pergunta' : 'Nova Pergunta'}</h3>
              <button onClick={() => setModalAberto(false)} style={{ background: 'none', border: 'none', cursor: 'pointer' }}><X size={24} /></button>
            </div>
            <div style={{ marginBottom: '1rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Texto da Pergunta</label>
              <input type="text" className="input-field" value={formulario.texto} onChange={e => setFormulario({...formulario, texto: e.target.value})} />
            </div>
            <div style={{ marginBottom: '1.5rem' }}>
              <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Tipo de Resposta</label>
              <select className="select-period" style={{ width: '100%' }} value={formulario.tipo} onChange={e => setFormulario({...formulario, tipo: e.target.value})}>
                <option value="Escala 1-5">Escala de Satisfação (1-5)</option>
                <option value="Múltipla escolha">Múltipla Escolha</option>
                <option value="Texto livre">Texto Livre</option>
              </select>
            </div>
            <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '1rem' }}>
              <button onClick={() => setModalAberto(false)} className="btn-outline">Cancelar</button>
              <button onClick={handleSalvar} className="btn-primary">Salvar</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}