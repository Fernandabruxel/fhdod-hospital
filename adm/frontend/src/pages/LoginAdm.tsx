import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock } from 'lucide-react';
import axios from 'axios';

export function LoginAdm() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      // NOTA: Usando localhost para não esperar o Render dormir. 
      // Na apresentação, você pode trocar para o link do Render.
      const res = await axios.post('https://fhdod-hospital-1.onrender.com/api/admin/login', { email, senha });
      
      // Salva o nome do admin no navegador (para mostrar no painel)
      localStorage.setItem('adminNome', res.data.admin.nome);
      
      navigate('/dashboard');
    } catch (error: any) {
      setErro(error.response?.data?.error || 'Erro ao conectar com o servidor.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>FHDOD</h2>
        <p>Área Administrativa</p>
        
        {erro && <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px', textAlign: 'center' }}>{erro}</div>}

        <form onSubmit={handleLogin}>
          <div className="input-group">
            <label>E-mail</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '14px', top: '16px', color: '#9CA3AF' }} />
              <input type="email" placeholder="admin@fhdod.com" value={email} onChange={(e) => setEmail(e.target.value)} style={{ paddingLeft: '44px' }} required />
            </div>
          </div>
          
          <div className="input-group">
            <label>Senha</label>
            <div style={{ position: 'relative' }}>
              <Lock size={18} style={{ position: 'absolute', left: '14px', top: '16px', color: '#9CA3AF' }} />
              <input type="password" placeholder="••••••••" value={senha} onChange={(e) => setSenha(e.target.value)} style={{ paddingLeft: '44px' }} required />
            </div>
          </div>

          <button type="submit" className="btn-login" disabled={carregando}>
            {carregando ? 'Entrando...' : 'Entrar no Painel'}
          </button>
        </form>

        <Link to="/cadastro" className="link-cadastro">
          Não tem uma conta? Cadastre-se
        </Link>
      </div>
    </div>
  );
} 