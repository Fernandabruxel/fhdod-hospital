import { useEffect, useState } from 'react';
import axios from 'axios';

export function Dashboard() {
  const [admins, setAdmins] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:3000/api/admins')
      .then(res => setAdmins(res.data))
      .catch(() => alert('Acesso negado'));
  }, []);

  return (
    <div>
      <h1>Painel Administrativo</h1>
      <ul>
        {admins.map((a: any) => <li key={a.id}>{a.nome} - {a.email}</li>)}
      </ul>
    </div>
  );
}