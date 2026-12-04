import { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { User, Lock, Mail } from 'lucide-react';
import axios from 'axios';

export function CadastroAdm() {
  const navigate = useNavigate();
  const [nome, setNome] = useState('');
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');
  const [erro, setErro] = useState('');
  const [carregando, setCarregando] = useState(false);

  const handleCadastro = async (e: React.FormEvent) => {
    e.preventDefault();
    setErro('');
    setCarregando(true);

    try {
      await axios.post('https://fhdod-hospital-1.onrender.com/api/admin/cadastro', { nome, email, senha });  
      alert('Cadastro realizado! Faça login.');
      navigate('/login');
    } catch (error: any) {
      setErro(error.response?.data?.error || 'Erro ao cadastrar. Tente outro e-mail.');
    } finally {
      setCarregando(false);
    }
  };

  return (
    <div className="login-container">
      <div className="login-card">
        <h2>FHDOD</h2>
        <p>Crie sua conta de Administrador</p>
        
        {erro && <div style={{ backgroundColor: '#FEE2E2', color: '#B91C1C', padding: '12px', borderRadius: '8px', marginBottom: '16px', fontSize: '14px', textAlign: 'center' }}>{erro}</div>}

        <form onSubmit={handleCadastro}>
          <div className="input-group">
            <label>Nome Completo</label>
            <div style={{ position: 'relative' }}>
              <User size={18} style={{ position: 'absolute', left: '14px', top: '16px', color: '#9CA3AF' }} />
              <input type="text" placeholder="Seu nome" value={nome} onChange={(e) => setNome(e.target.value)} style={{ paddingLeft: '44px' }} required />
            </div>
          </div>

          <div className="input-group">
            <label>E-mail</label>
            <div style={{ position: 'relative' }}>
              <Mail size={18} style={{ position: 'absolute', left: '14px', top: '16px', color: '#9CA3AF' }} />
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
            {carregando ? 'Cadastrando...' : 'Cadastrar'}
          </button>
        </form>

        <Link to="/login" className="link-cadastro">Já tem uma conta? Faça login</Link>
      </div>
    </div>
  );
} 