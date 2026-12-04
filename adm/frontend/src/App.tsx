import './index.css'; 
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { LoginAdm } from './pages/LoginAdm';
import { CadastroAdm } from './pages/CadastroAdm';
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
        {/* Rotas Públicas (sem menu) */}
        <Route path="/" element={<Navigate to="/login" replace />} />
        <Route path="/login" element={<LoginAdm />} />
        <Route path="/cadastro" element={<CadastroAdm />} />
        <Route path="/telao" element={<Telao />} />

        {/* Rotas Protegidas (com o Layout e Menu) */}
        <Route element={<LayoutAdm />}>
          <Route path="/dashboard" element={<PainelGeral />} />
          <Route path="/perguntas" element={<Perguntas />} />
          <Route path="/respostas" element={<Respostas />} />
          <Route path="/configuracoes" element={<Configuracoes />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App; 