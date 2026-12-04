import { Request, Response } from 'express';
import { pool } from '../config/db';
import { v4 as uuidv4 } from 'uuid';

export class AdminController {
  // --- GERENCIAMENTO DE PERGUNTAS ---
  async listarPerguntas(req: Request, res: Response) {
    try {
      const [perguntas]: any = await pool.query('SELECT * FROM perguntas ORDER BY created_at DESC');
      return res.json(perguntas);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao listar perguntas' });
    }
  }

  async criarPergunta(req: Request, res: Response) {
    try {
      const { texto, tipo } = req.body;
      const id = uuidv4();
      await pool.query('INSERT INTO perguntas (id, texto, tipo) VALUES (?, ?, ?)', [id, texto, tipo || 'NPS']);
      return res.status(201).json({ message: 'Pergunta criada com sucesso!', id });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao criar pergunta' });
    }
  }

  async editarPergunta(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { texto, tipo } = req.body;
      await pool.query('UPDATE perguntas SET texto = ?, tipo = ? WHERE id = ?', [texto, tipo, id]);
      return res.json({ message: 'Pergunta atualizada com sucesso!' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao editar pergunta' });
    }
  }

  async deletarPergunta(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await pool.query('DELETE FROM perguntas WHERE id = ?', [id]);
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao deletar pergunta' });
    }
  }

  // --- DADOS PARA O TELÃO E RESPOSTAS ---
  async dadosTelao(req: Request, res: Response) {
    try {
      const [total]: any = await pool.query('SELECT COUNT(*) as total FROM avaliacoes');
      const [media]: any = await pool.query('SELECT AVG(nota_nps) as nps_medio FROM avaliacoes');
      const [recentes]: any = await pool.query('SELECT protocolo, nota_nps, ponto_positivo, created_at FROM avaliacoes ORDER BY created_at DESC LIMIT 5');
      
      return res.json({
        totalAvaliacoes: total[0].total,
        mediaNPS: media[0].nps_medio || 0,
        ultimasRespostas: recentes
      });
    } catch (error: any) {
      console.error("ERRO NO TELÃO:", error); // Vai printar no terminal!
      return res.status(500).json({ error: error.message || 'Erro ao carregar dados do telão' });
    } 
  } 

  // --- LISTAR ADMINS ---
  async listarAdmins(req: Request, res: Response) {
    try {
      const [admins]: any = await pool.query('SELECT id, nome, email, created_at FROM admins');
      return res.json(admins);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao listar administradores' });
    }
  }
    async login(req: Request, res: Response) {
    try {
      const { email, senha } = req.body;
      
      // Busca o admin no banco pelo e-mail
      const [admins]: any = await pool.query('SELECT * FROM admins WHERE email = ?', [email]);
      
      if (admins.length === 0) {
        return res.status(401).json({ error: 'E-mail ou senha incorretos' });
      }

      const admin = admins[0];

      // Verifica a senha (para o projeto acadêmico, estamos salvando a senha pura, sem criptografia)
      if (admin.senha !== senha) {
        return res.status(401).json({ error: 'E-mail ou senha incorretos' });
      }

      // Login OK
      return res.json({ 
        message: 'Login realizado com sucesso!', 
        admin: { id: admin.id, nome: admin.nome, email: admin.email } 
      });
    } catch (error: any) {
      console.error("Erro no login:", error); // Vai printar no terminal
      return res.status(500).json({ error: error.message || 'Erro ao fazer login' });
    }
  }

  async cadastrarAdmin(req: Request, res: Response) {
    try {
      const { nome, email, senha } = req.body;
      const id = uuidv4();
      
      // Verifica se o e-mail já existe
      const [existe]: any = await pool.query('SELECT * FROM admins WHERE email = ?', [email]);
      if (existe.length > 0) {
        return res.status(400).json({ error: 'Este e-mail já está cadastrado' });
      }

      await pool.query('INSERT INTO admins (id, nome, email, senha) VALUES (?, ?, ?, ?)', [id, nome, email, senha]);
      return res.status(201).json({ message: 'Cadastro realizado com sucesso!', id });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao cadastrar administrador' });
    }
  }
} 