import { useState } from 'react';
import { useNavigate } from 'react-router-dom'; // IMPORTANTE

export function LoginAdm() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const navigate = useNavigate(); // IMPORTANTE

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && senha) {
      navigate('/dashboard'); // Trocamos o window.location por navigate
    }
  };


  return (
    <div className="login-container">
      <div className="login-card">
        <h2>Acesso Administrativo</h2>
        <form onSubmit={handleLogin}>
          <div style={{ marginBottom: '1rem' }}>
            <label>E-mail</label>
            <input type="email" className="input-field" onChange={e => setEmail(e.target.value)} />
          </div>
          <div style={{ marginBottom: '1rem' }}>
            <label>Senha</label>
            <input type="password" className="input-field" onChange={e => setSenha(e.target.value)} />
          </div>
          <button type="submit" className="btn-primary">Entrar</button>
        </form>
      </div>
    </div>
  );
}