import { useEffect, useState } from 'react';
import axios from 'axios';
import { Edit2, Trash2, Plus } from 'lucide-react';

export function Perguntas() {
  const [perguntas, setPerguntas] = useState<any[]>([]);
  const [editando, setEditando] = useState<any>(null);
  const [novaPergunta, setNovaPergunta] = useState('');
  const [carregando, setCarregando] = useState(false);
  
  const API_URL = 'https://fhdod-hospital-1.onrender.com/api'; 

  const carregarPerguntas = async () => {
    setCarregando(true);
    try {
      const res = await axios.get(`${API_URL}/admin/perguntas`);
      setPerguntas(res.data);
    } catch (error) {
      console.error("Erro ao carregar:", error);
    } finally {
      setCarregando(false);
    }
  };

  useEffect(() => { 
    carregarPerguntas(); 
  }, []);

  const handleSalvar = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editando && !novaPergunta) return alert('Digite a pergunta');
    setCarregando(true);
    try {
      if (editando) {
        await axios.put(`${API_URL}/admin/perguntas/${editando.id}`, editando);
        setEditando(null); 
      } else {
        await axios.post(`${API_URL}/admin/perguntas`, { texto: novaPergunta, tipo: 'Escala 1-5' });
        setNovaPergunta(''); 
      }
      carregarPerguntas();
    } catch (err) {
      alert('Erro ao salvar. Verifique se o Backend está rodando.');
    } finally {
      setCarregando(false);
    }
  };

  const handleDeletar = async (id: string) => {
    if (window.confirm("Tem certeza que deseja deletar esta pergunta?")) {
      setCarregando(true);
      try {
        await axios.delete(`${API_URL}/admin/perguntas/${id}`);
        carregarPerguntas();
      } catch (err) {
        alert('Erro ao deletar.');
      } finally {
        setCarregando(false);
      }
    }
  };

  return (
    <div>
      <header className="header-dashboard">
        <h1>Gerenciar Perguntas</h1>
        <p>Adicione, edite ou remova as perguntas da pesquisa.</p>
      </header>

      <div className="table-container">
        <table>
          <thead>
            <tr>
              <th>Pergunta</th>
              <th>Tipo</th>
              <th style={{ width: '120px' }}>Ações</th>
            </tr>
          </thead>
          <tbody>
            {perguntas.map((p: any) => (
              <tr key={p.id}>
                <td>{p.texto}</td>
                <td>{p.tipo}</td>
                <td>
                  <button className="btn-icon edit" onClick={() => setEditando(p)} title="Editar">
                    <Edit2 size={18} />
                  </button>
                  <button className="btn-icon delete" onClick={() => handleDeletar(p.id)} title="Deletar">
                    <Trash2 size={18} />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* FORMULÁRIO COM CSS INLINE À PROVA DE FALHAS */}
      <div style={{ 
        background: 'white', 
        padding: '32px', 
        borderRadius: '16px', 
        marginTop: '32px', 
        border: '1px solid #E5E7EB',
        boxShadow: '0 4px 6px -1px rgba(0,0,0,0.05)'
      }}>
        <h3 style={{ marginBottom: '24px', fontSize: '20px', fontWeight: 'bold' }}>
          {editando ? 'Editar Pergunta' : 'Adicionar Nova Pergunta'}
        </h3>
        
        <form onSubmit={handleSalvar} style={{ display: 'flex', gap: '16px', alignItems: 'flex-end', flexWrap: 'wrap' }}>
          
          <div style={{ flex: 1, minWidth: '200px', display: 'flex', flexDirection: 'column' }}>
            <label style={{ fontSize: '14px', fontWeight: '600', marginBottom: '8px', color: '#374151' }}>
              Texto da Pergunta
            </label>
            <input 
              type="text" 
              value={editando ? editando.texto : novaPergunta}
              onChange={e => editando ? setEditando({...editando, texto: e.target.value}) : setNovaPergunta(e.target.value)}
              placeholder="Ex: Como foi o atendimento?"
              style={{ 
                width: '100%', padding: '12px', border: '1px solid #D1D5DB', 
                borderRadius: '8px', fontSize: '16px', backgroundColor: '#F9FAFB' 
              }}
            />
          </div>

          <button 
            type="submit" 
            disabled={carregando}
            style={{ 
              display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
              backgroundColor: '#DC2626', color: 'white', border: 'none', 
              padding: '0 32px', height: '46px', borderRadius: '8px', 
              fontSize: '16px', fontWeight: 'bold', cursor: 'pointer',
              whiteSpace: 'nowrap'
            }}
          >
            <Plus size={18} /> 
            {carregando ? 'Salvando...' : editando ? 'Salvar Alterações' : 'Adicionar'}
          </button>

          {editando && (
            <button 
              type="button" 
              onClick={() => setEditando(null)}
              style={{ 
                backgroundColor: '#F3F4F6', color: '#4B5563', border: 'none', 
                padding: '0 24px', height: '46px', borderRadius: '8px', 
                fontSize: '16px', fontWeight: 'bold', cursor: 'pointer' 
              }}
            >
              Cancelar
            </button>
          )}
        </form>
      </div>
    </div>
  );
} 