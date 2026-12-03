import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export function LoginAdm() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && senha) {
      navigate('/dashboard');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', marginBottom: '2rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
            <svg style={{ width: '40px', height: '40px', color: 'var(--fhdod-red)' }} fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
            </svg>
            <h1 style={{ fontSize: '1.875rem', fontWeight: 'bold', color: 'var(--fhdod-red)', margin: 0 }}>FHDOD</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: '#6b7280', textAlign: 'center', margin: 0 }}>
            Fundação Hospitalar<br/>Dr. Oswaldo Diesel
          </p>
        </div>

        <h2 style={{ fontSize: '1.5rem', fontWeight: 'bold', textAlign: 'center', marginBottom: '1.5rem' }}>Acesso Administrativo</h2>

        <form onSubmit={handleLogin} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.25rem' }}>E-mail</label>
            <input type="email" value={email} onChange={e => setEmail(e.target.value)} className="input-field" placeholder="admin@fhdod.com" />
          </div>
          <div>
            <label style={{ display: 'block', fontSize: '0.875rem', fontWeight: '500', marginBottom: '0.25rem' }}>Senha</label>
            <input type="password" value={senha} onChange={e => setSenha(e.target.value)} className="input-field" placeholder="••••••••" />
          </div>
          <button type="submit" className="btn-primary" style={{ marginTop: '1rem' }}>Entrar no Painel</button>
        </form>
      </div>
    </div>
  );
}