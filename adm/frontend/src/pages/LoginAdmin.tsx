import { useState } from 'react';
import axios from 'axios';

export function LoginAdmin() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await axios.post('http://localhost:3000/api/admins/login', { email, senha });
      localStorage.setItem('adminToken', res.data.adminId);
      window.location.href = '/admin/dashboard';
    } catch (err) {
      alert('Login inválido');
    }
  };

  return (
    <form onSubmit={handleLogin}>
      <h2>Área Administrativa</h2>
      <input type="email" placeholder="E-mail" onChange={e => setEmail(e.target.value)} />
      <input type="password" placeholder="Senha" onChange={e => setSenha(e.target.value)} />
      <button type="submit">Entrar</button>
    </form>
  );
}