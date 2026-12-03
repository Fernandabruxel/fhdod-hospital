import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { LayoutDashboard, MessageSquareText, Inbox, Tv, Settings, LogOut } from 'lucide-react';

export function LayoutAdm() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/dashboard', label: 'Painel Geral', icon: <LayoutDashboard size={20} /> },
    { path: '/perguntas', label: 'Perguntas', icon: <MessageSquareText size={20} /> },
    { path: '/respostas', label: 'Respostas', icon: <Inbox size={20} /> },
    { path: '/telao', label: 'Telão', icon: <Tv size={20} /> },
    { path: '/configuracoes', label: 'Configurações', icon: <Settings size={20} /> },
  ];

  return (
    <div className="layout-container">
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h1>FHOD</h1>
          <span className="badge-admin">Admin</span>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              {item.icon}
              <span>{item.label}</span>
            </Link>
          ))}
        </nav>

        <button onClick={() => navigate('/login')} className="nav-item logout-btn">
          <LogOut size={20} /> <span>Sair</span>
        </button>
      </aside>

      <main className="main-content">
        <Outlet />
      </main>
    </div>
  );
}