import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, HelpCircle, Inbox, Settings, Tv, LogOut } from 'lucide-react';

export function LayoutAdm() {
  const location = useLocation();

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        {/* Nome limpo, apenas FHDOD */}
        <div className="sidebar-logo">
          FHDOD
        </div>
        
        <Link to="/dashboard" className={`menu-item ${location.pathname === '/dashboard' ? 'active' : ''}`}>
          <LayoutDashboard size={20} /> Painel Geral
        </Link>
        <Link to="/perguntas" className={`menu-item ${location.pathname === '/perguntas' ? 'active' : ''}`}>
          <HelpCircle size={20} /> Perguntas
        </Link>
        <Link to="/respostas" className={`menu-item ${location.pathname === '/respostas' ? 'active' : ''}`}>
          <Inbox size={20} /> Respostas
        </Link>
        <Link to="/configuracoes" className={`menu-item ${location.pathname === '/configuracoes' ? 'active' : ''}`}>
          <Settings size={20} /> Configurações
        </Link>
        <Link to="/telao" className={`menu-item ${location.pathname === '/telao' ? 'active' : ''}`}>
          <Tv size={20} /> Telão
        </Link>

        <Link to="/login" className="menu-item" style={{ marginTop: 'auto', color: '#DC2626' }}>
          <LogOut size={20} /> Sair
        </Link>
      </aside>

      <main className="main-content">
        <Outlet /> 
      </main>
    </div>
  );
} 