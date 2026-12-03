import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { User, Lock } from 'lucide-react';

export function LoginAdm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && senha) {
      navigate('/dashboard');
    } else {
      alert('Preencha todos os campos!');
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>FHDOD</h2>
        <p>Área Administrativa</p>
        
        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>E-mail</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#9CA3AF' }} />
              <input 
                type="email" 
                placeholder="admin@fhdod.com" 
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                style={{ paddingLeft: '40px' }}
              />
            </div>
          </div>
          
          <div className="input-group">
            <label>Senha</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '12px', top: '12px', color: '#9CA3AF' }} />
              <input 
                type="password" 
                placeholder="••••••••" 
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                style={{ paddingLeft: '40px' }}
              />
            </div>
          </div>

          <button type="submit" className="btn-login">
            Entrar no Painel
          </button>
        </form>
      </div>
    </div>
  );
} 