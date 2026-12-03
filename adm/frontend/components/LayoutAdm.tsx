import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';

export function LayoutAdm() {
  const location = useLocation();
  const navigate = useNavigate();

  const menuItems = [
    { path: '/dashboard', label: 'Painel Geral', icon: '📊' },
    { path: '/perguntas', label: 'Perguntas', icon: '📝' },
    { path: '/respostas', label: 'Respostas', icon: '💬' },
    { path: '/telao', label: 'Telão', icon: '📺' },
    { path: '/configuracoes', label: 'Configurações', icon: '⚙️' },
  ];

  const handleSair = () => {
    // Aqui você limpa o token de autenticação no futuro
    navigate('/login');
  };

  return (
    <div className="layout-container">
      {/* Menu Lateral */}
      <aside className="sidebar">
        <div className="sidebar-logo">
          <h1>FHDOD</h1>
          <span className="badge-admin">Admin</span>
        </div>

        <nav className="sidebar-nav">
          {menuItems.map((item) => (
            <Link 
              key={item.path} 
              to={item.path}
              className={`nav-item ${location.pathname === item.path ? 'active' : ''}`}
            >
              <span className="nav-icon">{item.icon}</span>
              {item.label}
            </Link>
          ))}
        </nav>

        <button onClick={handleSair} className="nav-item logout-btn">
          <span className="nav-icon">🚪</span> Sair
        </button>
      </aside>

      {/* Conteúdo Principal */}
      <main className="main-content">
        <Outlet /> {/* Aqui as páginas serão renderizadas */}
      </main>
    </div>
  );
}