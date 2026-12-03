import { Save, Shield, Bell } from 'lucide-react';

export function Configuracoes() {
  return (
    <div className="page-content">
      <header className="page-header" style={{ marginBottom: '1.5rem' }}>
        <div>
          <h2>Configurações</h2>
          <p>Gerencie as preferências do sistema e da sua conta.</p>
        </div>
      </header>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1.5rem' }}>
        
        {/* Perfil */}
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}><Shield size={20} className="text-red-600"/> Dados do Administrador</h3>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>Nome Completo</label>
            <input type="text" className="input-field" defaultValue="Administrador FHOD" />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.25rem' }}>E-mail</label>
            <input type="email" className="input-field" defaultValue="admin@fhdod.com" />
          </div>
          <button className="btn-primary" style={{ width: 'auto', padding: '0.5rem 1.5rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Save size={16} /> Salvar Alterações
          </button>
        </div>

        {/* Preferências do Telão */}
        <div className="card">
          <h3 style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.5rem' }}><Bell size={20} className="text-red-600"/> Preferências do Telão</h3>
          <div style={{ marginBottom: '1.5rem' }}>
            <label style={{ display: 'block', fontSize: '0.85rem', marginBottom: '0.5rem' }}>Tempo de atualização automática</label>
            <select className="select-period" style={{ width: '100%' }}>
              <option>A cada 30 segundos</option>
              <option>A cada 1 minuto</option>
              <option>A cada 5 minutos</option>
            </select>
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <input type="checkbox" defaultChecked id="notificacoes" />
            <label htmlFor="notificacoes" style={{ fontSize: '0.9rem' }}>Exibir notificações de novas respostas no painel</label>
          </div>
        </div>

      </div>
    </div>
  );
}