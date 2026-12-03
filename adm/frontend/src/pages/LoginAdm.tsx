import { useState } from 'react';

export function LoginAdm() {
  const [email, setEmail] = useState('');
  const [senha, setSenha] = useState('');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    // Aqui futuramente você chama a API (axios.post('http://localhost:3334/api/adm/login'))
    if (email && senha) {
      window.location.href = '/dashboard'; // Redireciona provisoriamente
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <div className="bg-white p-10 rounded-2xl shadow-sm w-full max-w-md border border-gray-100">
        
        {/* Logo FHDOD (Simulada com HTML/CSS para ficar igual) */}
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center gap-2 mb-2">
            <svg className="w-10 h-10 text-fhdod-red" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19 10.5h-5.5V5c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v5.5H5c-.83 0-1.5.67-1.5 1.5s.67 1.5 1.5 1.5h5.5V19c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-5.5H19c.83 0 1.5-.67 1.5-1.5s-.67-1.5-1.5-1.5z"/>
            </svg>
            <h1 className="text-3xl font-bold text-fhdod-red tracking-tight">FHDOD</h1>
          </div>
          <p className="text-sm text-gray-500 text-center">Fundação Hospitalar<br/>Dr. Oswaldo Diesel</p>
        </div>

        <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">Acesso Administrativo</h2>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">E-mail</label>
            <input 
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-fhdod-red focus:border-transparent transition"
              placeholder="admin@fhdod.com"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Senha</label>
            <input 
              type="password" 
              value={senha}
              onChange={e => setSenha(e.target.value)}
              className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:ring-2 focus:ring-fhdod-red focus:border-transparent transition"
              placeholder="••••••••"
            />
          </div>
          <button 
            type="submit" 
            className="w-full bg-fhdod-red text-white font-semibold py-3 rounded-lg hover:bg-red-700 transition-colors mt-6"
          >
            Entrar no Painel
          </button>
        </form>
      </div>
    </div>
  );
}