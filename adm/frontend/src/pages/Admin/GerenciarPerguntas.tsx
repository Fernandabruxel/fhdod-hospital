import { useState, useEffect } from 'react';
import axios from 'axios';

export function GerenciarPerguntas() {
  const [perguntas, setPerguntas] = useState([]);
  const [novaPergunta, setNovaPergunta] = useState('');

  useEffect(() => {
    // Buscar perguntas do backend
    axios.get('http://localhost:3333/api/admin/perguntas').then(res => {
      // setPerguntas(res.data);
    });
  }, []);

  const handleCriar = async () => {
    if (!novaPergunta) return;
    await axios.post('http://localhost:3333/api/admin/perguntas', { texto: novaPergunta, tipo: 'NPS' });
    setNovaPergunta('');
    alert('Pergunta criada!');
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Gerenciar Perguntas da Experiência</h1>
      
      <div className="bg-white p-6 rounded-lg shadow mb-8 flex gap-4">
        <input 
          type="text" 
          value={novaPergunta}
          onChange={(e) => setNovaPergunta(e.target.value)}
          placeholder="Digite a nova pergunta..."
          className="flex-1 border border-gray-300 rounded px-4 py-2"
        />
        <button onClick={handleCriar} className="bg-red-600 text-white px-6 py-2 rounded hover:bg-red-700">
          Adicionar Pergunta
        </button>
      </div>

      <div className="bg-white rounded-lg shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-gray-50 border-b">
            <tr>
              <th className="p-4 font-semibold text-gray-600">Pergunta</th>
              <th className="p-4 font-semibold text-gray-600">Ações</th>
            </tr>
          </thead>
          <tbody>
            {/* Lista de exemplo - substitua pelo map real de perguntas */}
            {['Como foi seu atendimento?', 'O ambiente estava limpo?'].map((p, i) => (
              <tr key={i} className="border-b last:border-0">
                <td className="p-4">{p}</td>
                <td className="p-4 flex gap-2">
                  <button className="text-blue-600 hover:underline">Editar</button>
                  <button className="text-red-600 hover:underline">Excluir</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}