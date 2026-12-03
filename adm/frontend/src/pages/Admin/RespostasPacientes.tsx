import { useEffect, useState } from 'react';
import axios from 'axios';

export function RespostasPacientes() {
  const [respostas, setRespostas] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3333/api/admin/respostas').then(res => {
      // setRespostas(res.data);
    });
  }, []);

  return (
    <div className="p-8 max-w-5xl mx-auto">
      <h1 className="text-2xl font-bold mb-6 text-gray-800">Respostas dos Pacientes</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {/* Exemplo de Card de Resposta */}
        <div className="bg-white p-6 rounded-lg shadow border-l-4 border-red-500">
          <div className="flex justify-between items-start mb-4">
            <div>
              <h3 className="font-bold text-lg">Paciente Anônimo #123</h3>
              <p className="text-sm text-gray-500">Respondido em: 02/12/2026 às 14:30</p>
            </div>
            <span className="bg-green-100 text-green-800 text-xs font-bold px-2 py-1 rounded">NPS: 10</span>
          </div>
          <p className="text-gray-700 mb-4">"O atendimento foi excelente, mas a recepção demorou um pouco."</p>
          <div className="flex gap-2 mt-4 pt-4 border-t">
            <button className="text-sm text-blue-600 border border-blue-600 px-3 py-1 rounded hover:bg-blue-50">Marcar como Lido</button>
            <button className="text-sm text-gray-600 border border-gray-300 px-3 py-1 rounded hover:bg-gray-50">Arquivar</button>
          </div>
        </div>
      </div>
    </div>
  );
}