import { Request, Response } from 'express';
import { pool } from '../config/db';
import { v4 as uuidv4 } from 'uuid';

export class SetorController {
  // Listar Setores
  async listar(req: Request, res: Response) {
    try {
      const [setores]: any = await pool.query('SELECT * FROM setores ORDER BY nome ASC');
      return res.json(setores);
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao listar setores' });
    }
  }

  // Criar Setor
  async criar(req: Request, res: Response) {
    try {
      const { nome, descricao } = req.body;
      const id = uuidv4();
      await pool.query('INSERT INTO setores (id, nome, descricao) VALUES (?, ?, ?)', [id, nome, descricao]);
      return res.status(201).json({ message: 'Setor criado com sucesso!', id });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao criar setor' });
    }
  }

  // Atualizar Setor
  async atualizar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      const { nome, descricao } = req.body;
      await pool.query('UPDATE setores SET nome = ?, descricao = ? WHERE id = ?', [nome, descricao, id]);
      return res.json({ message: 'Setor atualizado com sucesso!' });
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao atualizar setor' });
    }
  }

  // Deletar Setor
  async deletar(req: Request, res: Response) {
    try {
      const { id } = req.params;
      await pool.query('DELETE FROM setores WHERE id = ?', [id]);
      return res.status(204).send();
    } catch (error) {
      return res.status(500).json({ error: 'Erro ao deletar setor' });
    }
  }
} 