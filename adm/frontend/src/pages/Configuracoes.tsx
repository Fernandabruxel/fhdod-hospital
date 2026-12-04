import { Save, Bell, UserCircle } from 'lucide-react';
import { useState } from 'react';

export function Configuracoes() {
  const [salvo, setSalvo] = useState(false);

  const handleSalvar = (e: React.FormEvent) => {
    e.preventDefault();
    setSalvo(true);
    setTimeout(() => setSalvo(false), 3000);
  };

  return (
    <div>
      <header className="header-dashboard">
        <h1>Configurações</h1>
        <p>Gerencie as preferências do sistema e da sua conta.</p>
      </header>

      <div className="charts-grid">
        {/* Coluna 1: Dados do Admin */}
        <div className="chart-card">
          <h2><UserCircle size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} /> Dados do Administrador</h2>
          
          <form onSubmit={handleSalvar}>
            <div className="input-group">
              <label>Nome Completo</label>
              <input type="text" defaultValue="Administrador FHDOD" />
            </div>
            <div className="input-group">
              <label>E-mail</label>
              <input type="email" defaultValue="admin@fhdod.com" />
            </div>
            <button type="submit" className="btn-salvar" style={{ width: 'auto', padding: '12px 24px' }}>
              <Save size={18} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} />
              {salvo ? 'Salvo com sucesso!' : 'Salvar Alterações'}
            </button>
          </form>
        </div>

        {/* Coluna 2: Preferências do Telão */}
        <div className="chart-card">
          <h2><Bell size={20} style={{ display: 'inline', marginRight: '8px', verticalAlign: 'middle' }} /> Preferências do Telão</h2>
          
          <div className="input-group">
            <label>Tempo de atualização automática</label>
            <select>
              <option>A cada 30 segundos</option>
              <option>A cada 1 minuto</option>
              <option>A cada 5 minutos</option>
            </select>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginTop: '24px' }}>
            <input type="checkbox" defaultChecked style={{ width: '20px', height: '20px', accentColor: '#DC2626' }} />
            <label style={{ margin: 0, fontWeight: '500' }}>Exibir notificações de novas respostas</label>
          </div>
        </div>
      </div>
    </div>
  );
} 