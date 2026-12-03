import './index.css'; 
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginAdm } from './pages/LoginAdm';
import { LayoutAdm } from './components/LayoutAdm';
import { PainelGeral } from './pages/PainelGeral';
import { Perguntas } from './pages/Perguntas';
import { Respostas } from './pages/Respostas';
import { Configuracoes } from './pages/Configuracoes';
import { Telao } from './pages/Telao';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginAdm />} />
        
        {/* O LayoutAdm envolve as páginas abaixo e contém o menu lateral */}
        <Route element={<LayoutAdm />}>
          <Route path="/dashboard" element={<PainelGeral />} />
          <Route path="/perguntas" element={<Perguntas />} />
          <Route path="/respostas" element={<Respostas />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
        </Route>

        <Route path="/telao" element={<Telao />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App; 