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
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao carregar dados do telão' });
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
} 