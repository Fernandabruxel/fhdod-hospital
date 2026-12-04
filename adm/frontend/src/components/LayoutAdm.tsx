import { Outlet, Link, useLocation } from 'react-router-dom';
import { LayoutDashboard, HelpCircle, Inbox, Settings, Tv, LogOut } from 'lucide-react';

export function LayoutAdm() {
  const location = useLocation();

  return (
    <div className="admin-layout">
      <aside className="sidebar">
        <div className="sidebar-logo">FHDOD</div>
        
        <Link to="/dashboard" className={`menu-item ${location.pathname === '/dashboard' ? 'active' : ''}`}>
          <LayoutDashboard size={22} /> <span>Painel</span>
        </Link>
        <Link to="/perguntas" className={`menu-item ${location.pathname === '/perguntas' ? 'active' : ''}`}>
          <HelpCircle size={22} /> <span>Perguntas</span>
        </Link>
        <Link to="/respostas" className={`menu-item ${location.pathname === '/respostas' ? 'active' : ''}`}>
          <Inbox size={22} /> <span>Respostas</span>
        </Link>
        <Link to="/configuracoes" className={`menu-item ${location.pathname === '/configuracoes' ? 'active' : ''}`}>
          <Settings size={22} /> <span>Config</span>
        </Link>
        <Link to="/telao" className={`menu-item ${location.pathname === '/telao' ? 'active' : ''}`}>
          <Tv size={22} /> <span>Telão</span>
        </Link>
        <Link to="/login" className="menu-item" style={{ color: '#DC2626', marginTop: 'auto' }}>
          <LogOut size={22} /> <span>Sair</span>
        </Link>
      </aside>

      <main className="main-content">
        <Outlet /> 
      </main>
    </div>
  );
} 