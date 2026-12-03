import { useEffect, useState } from 'react';
import axios from 'axios';

export function TelaoHospital() {
  const [dados, setDados] = useState({ total: 0, nps: 0.0, historico: [] });

  const buscarDados = () => {
    // axios.get('http://localhost:3333/api/admin/telao').then(res => setDados(res.data));
  };

  useEffect(() => {
    buscarDados();
    const interval = setInterval(buscarDados, 10000); // Atualiza a cada 10s
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="min-h-screen bg-slate-900 text-white flex flex-col p-8 font-sans">
      {/* Cabeçalho */}
      <header className="flex justify-between items-center border-b border-slate-700 pb-6 mb-8">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-red-600 rounded-lg flex items-center justify-center text-2xl font-bold">+</div>
          <h1 className="text-4xl font-bold tracking-wider">FHDOD - Experiência do Paciente</h1>
        </div>
        <div className="text-slate-400 text-xl">
          {new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}
        </div>
      </header>

      {/* Métricas Principais */}
      <div className="grid grid-cols-2 gap-8 mb-12">
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 flex flex-col items-center justify-center">
          <h2 className="text-2xl text-slate-400 mb-2">Total de Avaliações</h2>
          <p className="text-8xl font-black text-white">{dados.total}</p>
        </div>
        <div className="bg-slate-800 rounded-2xl p-8 border border-slate-700 flex flex-col items-center justify-center">
          <h2 className="text-2xl text-slate-400 mb-2">Média NPS</h2>
          <p className={`text-8xl font-black ${dados.nps >= 50 ? 'text-green-500' : 'text-yellow-500'}`}>
            {dados.nps.toFixed(1)}
          </p>
        </div>
      </div>

      {/* Histórico Recente */}
      <div className="flex-1 bg-slate-800 rounded-2xl p-8 border border-slate-700">
        <h2 className="text-3xl font-semibold mb-6 text-slate-300 border-b border-slate-700 pb-4">Últimas Experiências</h2>
        <div className="space-y-4">
          {/* Exemplo de item do histórico */}
          <div className="flex items-center gap-6 bg-slate-700/50 p-4 rounded-xl animate-fade-in">
            <div className="w-16 h-16 bg-green-500/20 text-green-400 rounded-full flex items-center justify-center text-2xl font-bold">10</div>
            <div>
              <p className="text-xl text-slate-200">"Atendimento rápido e humanizado. Parabéns à equipe!"</p>
              <p className="text-sm text-slate-400 mt-1">Há 2 minutos</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}